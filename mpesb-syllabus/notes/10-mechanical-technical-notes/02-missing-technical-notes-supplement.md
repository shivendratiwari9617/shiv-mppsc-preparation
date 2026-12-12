# Missing Technical Notes Supplement for Mechanical Government Exams
## Only Additional Technical Points Not Covered Adequately in the First File
_Format rule followed: each point has a technical definition, 2–4 exam-focused facts, and formula explanation in one technical line where applicable._

---

# 1. Strength of Materials – Missing Points

## 1.1 Shear stress in beams
**Technical definition:** Shear stress in a beam is the internal tangential stress developed at a section due to transverse shear force.

**Exam-focused facts:**
- Shear stress distribution is not uniform over the beam cross-section.
- In rectangular sections, shear stress is maximum at neutral axis and zero at top and bottom fibers.
- In I-sections, web carries most of the shear force.
- Shear stress is important near supports where shear force is high.

**Formula:**
- $\tau = \frac{VQ}{Ib}$: $\tau$ shear stress, $V$ shear force, $Q$ first moment of area above or below the layer, $I$ moment of inertia, $b$ width at the layer.

## 1.2 Slope and deflection of beams
**Technical definition:** Slope is the angular rotation of the elastic curve of a beam, and deflection is the linear displacement of a point on the beam from its original position.

**Exam-focused facts:**
- Deflection must remain within permissible limits in design.
- Maximum deflection depends on loading, span, support condition, and flexural rigidity.
- Double integration and moment-area methods are common solution methods.
- Higher value of $EI$ reduces deflection.

**Formula:**
- $EI\frac{d^2y}{dx^2} = M$: $E$ Young’s modulus, $I$ moment of inertia, $y$ deflection, $x$ beam coordinate, $M$ bending moment at section.

## 1.3 Combined stresses
**Technical definition:** Combined stress occurs when a member is subjected to more than one type of loading simultaneously, such as axial load, bending, torsion, or shear.

**Exam-focused facts:**
- Real machine elements often work under combined loading rather than pure loading.
- Combined normal stress may be tensile on one side and compressive on the other.
- Shafts commonly experience torsion with bending.
- Superposition is used when material behavior is within elastic limit.

**Formula:**
- $\sigma = \frac{P}{A} \pm \frac{My}{I}$: $\sigma$ combined normal stress, $P$ axial load, $A$ area, $M$ bending moment, $y$ distance from neutral axis, $I$ moment of inertia.

## 1.4 Strain energy
**Technical definition:** Strain energy is the energy stored in a body due to elastic deformation under applied load.

**Exam-focused facts:**
- It is recoverable if the material remains within elastic limit.
- It is important in impact loading and resilience problems.
- Area under stress-strain curve gives strain energy per unit volume.
- Gradually applied load stores less energy than suddenly applied or impact load for same maximum deformation.

**Formula:**
- $U = \frac{\sigma^2}{2E} \times \text{Volume}$: $U$ strain energy, $\sigma$ stress, $E$ Young’s modulus, Volume is loaded body volume.

## 1.5 Theories of failure basics
**Technical definition:** Theories of failure are criteria used to predict yielding or fracture of a material under complex stress conditions.

**Exam-focused facts:**
- Maximum principal stress theory is more suitable for brittle materials.
- Maximum shear stress theory is widely used for ductile materials.
- Distortion energy theory is also important for ductile material design.
- Failure theory selection depends on material behavior.

**Formula:**
- $\tau_{max} = \frac{\sigma_1 - \sigma_3}{2}$: $\tau_{max}$ maximum shear stress, $\sigma_1$ major principal stress, $\sigma_3$ minor principal stress.

---

# 2. Fluid Mechanics / Hydraulics – Missing Points

## 2.1 Manometers
**Technical definition:** A manometer is a pressure measuring device that balances fluid pressure against a column of liquid.

**Exam-focused facts:**
- Simple manometer measures pressure relative to atmosphere.
- Differential manometer measures pressure difference between two points.
- Heavier manometric liquid increases compactness.
- Pressure head relation depends on density and liquid column difference.

**Formula:**
- $P = \rho gh$: $P$ pressure, $\rho$ manometric liquid density, $g$ gravitational acceleration, $h$ vertical liquid column height.

## 2.2 Venturimeter
**Technical definition:** A venturimeter is a differential pressure flow measuring device based on Bernoulli principle and continuity equation.

**Exam-focused facts:**
- It consists of converging section, throat, and diverging section.
- Pressure drops at throat due to increase in velocity.
- It gives low head loss compared with orifice meter.
- Coefficient of discharge corrects ideal discharge.

**Formula:**
- $Q = C_d\frac{A_1A_2}{\sqrt{A_1^2-A_2^2}}\sqrt{2gh}$: $Q$ discharge, $C_d$ coefficient of discharge, $A_1,A_2$ inlet and throat areas, $g$ gravity, $h$ differential head.

## 2.3 Orificemeter
**Technical definition:** An orificemeter is a flow measuring device in which discharge is determined by pressure drop across an orifice plate.

**Exam-focused facts:**
- It is cheaper and simpler than venturimeter.
- Head loss is higher than in venturimeter.
- Discharge depends on pressure difference across the orifice.
- It is widely used in industrial piping systems.

**Formula:**
- $Q = C_d A_o\sqrt{\frac{2gh}{1-\beta^4}}$: $Q$ discharge, $C_d$ coefficient of discharge, $A_o$ orifice area, $h$ differential head, $\beta$ diameter ratio.

## 2.4 Pitot tube
**Technical definition:** A pitot tube is a device used to measure local fluid velocity by converting kinetic head into pressure head.

**Exam-focused facts:**
- It measures stagnation pressure at the probe opening.
- It is commonly used in ducts, pipes, and air flow measurement.
- Velocity is obtained from difference between stagnation and static pressure.
- It is suitable for point velocity measurement, not direct total discharge.

**Formula:**
- $V = C\sqrt{2gh}$: $V$ fluid velocity, $C$ coefficient of pitot tube, $g$ gravity, $h$ pressure head difference.

## 2.5 Hydraulic gradient line and total energy line
**Technical definition:** Hydraulic gradient line represents pressure head plus datum head, while total energy line represents pressure head plus velocity head plus datum head.

**Exam-focused facts:**
- Total energy line always lies above hydraulic gradient line by velocity head.
- In horizontal pipe with constant diameter, both lines fall in direction of flow due to head loss.
- HGL may fall below pipe centerline if pressure becomes negative gauge.
- These lines are important in pump and siphon analysis.

**Formula:**
- $HGL = \frac{P}{\rho g} + z$: $P/\rho g$ pressure head, $z$ datum head.
- $TEL = \frac{P}{\rho g} + \frac{V^2}{2g} + z$: $V^2/2g$ velocity head added to HGL gives total energy line.

## 2.6 Hagen–Poiseuille law
**Technical definition:** Hagen–Poiseuille law gives the laminar flow discharge of a viscous fluid through a circular pipe.

**Exam-focused facts:**
- It is valid only for laminar, steady, fully developed flow in a circular pipe.
- Discharge is directly proportional to pressure difference.
- Discharge is very sensitive to pipe radius.
- It is useful in capillary and viscous flow analysis.

**Formula:**
- $Q = \frac{\pi \Delta P r^4}{8\mu L}$: $Q$ discharge, $\Delta P$ pressure difference, $r$ pipe radius, $\mu$ dynamic viscosity, $L$ pipe length.

## 2.7 Boundary layer basics
**Technical definition:** Boundary layer is the thin region near a solid surface in which fluid velocity changes from zero at the wall to free stream value.

**Exam-focused facts:**
- Velocity at the wall is zero due to no-slip condition.
- Boundary layer may be laminar or turbulent.
- Boundary layer thickness increases along the flow direction.
- Separation occurs when adverse pressure gradient causes reverse flow near the surface.

---

# 3. Thermodynamics / Boilers / Power Plant – Missing Points

## 3.1 Rankine cycle
**Technical definition:** Rankine cycle is the ideal vapor power cycle used to represent steam power plant operation.

**Exam-focused facts:**
- It consists of pump, boiler, turbine, and condenser processes.
- It is the basic cycle for steam power plants.
- Superheating and reheating improve cycle efficiency.
- Condenser lowers turbine exhaust pressure and increases work output.

**Formula:**
- $\eta = \frac{W_t - W_p}{Q_{in}}$: $\eta$ Rankine efficiency, $W_t$ turbine work, $W_p$ pump work, $Q_{in}$ heat supplied in boiler.

## 3.2 Steam nozzle basics
**Technical definition:** A steam nozzle is a flow passage of varying area used to convert pressure energy of steam into kinetic energy.

**Exam-focused facts:**
- Convergent nozzle is used for subsonic flow.
- Convergent-divergent nozzle is used for supersonic expansion.
- Steam velocity increases as pressure drops through nozzle.
- Nozzle efficiency is less than 100 percent due to friction.

## 3.3 Condensers
**Technical definition:** A condenser is a heat exchanger in which exhaust steam is condensed into water by removing latent heat.

**Exam-focused facts:**
- It maintains low back pressure at turbine exhaust.
- Surface condenser keeps steam and cooling water separate.
- Jet condenser mixes steam directly with cooling water.
- Condensers improve plant efficiency by increasing turbine work.

## 3.4 Draught in boilers
**Technical definition:** Draught is the pressure difference that causes flow of air into the furnace and flue gases through the boiler passages.

**Exam-focused facts:**
- Natural draught is produced by chimney action.
- Forced draught uses fans to push air into furnace.
- Induced draught uses fans to draw flue gas out.
- Proper draught is necessary for efficient combustion.

## 3.5 Calorific value basics
**Technical definition:** Calorific value is the amount of heat released by complete combustion of a unit quantity of fuel.

**Exam-focused facts:**
- Higher calorific value includes latent heat of water vapor formed.
- Lower calorific value excludes latent heat of water vapor.
- Fuel selection depends strongly on calorific value.
- Units may be kJ/kg for solids and liquids or kJ/m³ for gases.

---

# 4. Refrigeration and Air Conditioning – Missing Points

## 4.1 Humidity ratio
**Technical definition:** Humidity ratio is the mass of water vapor present per unit mass of dry air in moist air.

**Exam-focused facts:**
- It is also called specific humidity.
- It remains constant during sensible heating or cooling without moisture change.
- It is a basic psychrometric property.
- It is usually expressed in kg water vapor per kg dry air.

**Formula:**
- $\omega = 0.622\frac{P_v}{P-P_v}$: $\omega$ humidity ratio, $P_v$ partial pressure of water vapor, $P$ total pressure of moist air.

## 4.2 Relative humidity
**Technical definition:** Relative humidity is the ratio of actual water vapor content in air to the maximum possible vapor content at the same temperature.

**Exam-focused facts:**
- It indicates how close air is to saturation.
- High relative humidity reduces evaporation from human skin.
- Relative humidity changes with temperature even if moisture content remains same.
- It is important in comfort air conditioning.

**Formula:**
- $\phi = \frac{P_v}{P_{vs}}$: $\phi$ relative humidity, $P_v$ actual vapor pressure, $P_{vs}$ saturation vapor pressure at same temperature.

## 4.3 Sensible heat factor
**Technical definition:** Sensible heat factor is the ratio of sensible heat to total heat in an air-conditioning process.

**Exam-focused facts:**
- It indicates whether the process is mainly temperature change or moisture removal.
- Total heat is the sum of sensible and latent heat.
- SHF is important in cooling coil and room load analysis.
- Value of SHF lies between 0 and 1.

**Formula:**
- $SHF = \frac{SH}{SH+LH}$: $SHF$ sensible heat factor, $SH$ sensible heat, $LH$ latent heat.

## 4.4 Vapor absorption refrigeration system
**Technical definition:** Vapor absorption refrigeration system is a refrigeration system in which compressor work is replaced mainly by heat energy and absorber-generator arrangement.

**Exam-focused facts:**
- Common working pairs are ammonia-water and lithium bromide-water.
- It uses little mechanical work compared with VCRS.
- It is suitable where low-grade heat is available.
- It has lower COP than vapor compression system.

## 4.5 Air washer
**Technical definition:** An air washer is an air-conditioning device that conditions air by direct contact with water spray.

**Exam-focused facts:**
- It may humidify, dehumidify, cool, or clean air depending on water temperature.
- It is based on direct contact heat and mass transfer.
- It is used in textile and comfort conditioning systems.
- It can also remove dust particles from air.

---

# 5. Manufacturing / Production Engineering – Missing Points

## 5.1 Casting defects
**Technical definition:** Casting defects are undesired irregularities produced in a casting during mold preparation, pouring, solidification, or cooling.

**Exam-focused facts:**
- Blowholes are caused by trapped gas.
- Shrinkage cavity forms due to improper feeding during solidification.
- Cold shut occurs when two metal streams fail to fuse properly.
- Misrun occurs when molten metal solidifies before filling mold completely.

## 5.2 Welding defects
**Technical definition:** Welding defects are flaws formed in a weld joint due to improper welding conditions, materials, or technique.

**Exam-focused facts:**
- Common defects are porosity, slag inclusion, undercut, and lack of fusion.
- Cracks are the most serious welding defects.
- Defects reduce joint strength and reliability.
- Proper heat input and electrode selection reduce defects.

## 5.3 Welding inspection
**Technical definition:** Welding inspection is the examination of a weld joint to verify quality, soundness, and conformity to specification.

**Exam-focused facts:**
- Visual inspection is the first and simplest inspection method.
- Non-destructive testing includes radiography, ultrasonic, dye penetrant, and magnetic particle testing.
- Inspection may be done before, during, and after welding.
- Acceptance depends on defect type, size, and service requirement.

## 5.4 Non-traditional machining
**Technical definition:** Non-traditional machining is material removal by methods other than direct mechanical cutting with a sharp tool.

**Exam-focused facts:**
- EDM removes material by electrical spark erosion.
- ECM removes material by controlled electrochemical dissolution.
- USM uses abrasive slurry with ultrasonic vibration.
- These processes are useful for hard and difficult-to-machine materials.

## 5.5 Metal cutting theory basics
**Technical definition:** Metal cutting theory studies chip formation, cutting forces, tool geometry, and energy relationships during machining.

**Exam-focused facts:**
- Orthogonal cutting is the basic idealized model for analysis.
- Chip may be continuous, discontinuous, or with built-up edge.
- Rake angle affects cutting force and chip flow.
- Merchant circle is used for cutting force analysis.

## 5.6 Machining time basics
**Technical definition:** Machining time is the time required to complete a machining operation under specified cutting conditions.

**Exam-focused facts:**
- It depends on cutting speed, feed, job dimensions, and travel length.
- Extra approach and over-travel are often included in practical calculations.
- Machining time is important in production planning and cost estimation.
- Different operations have different time formulas.

**Formula:**
- $T_m = \frac{L}{fN}$: $T_m$ machining time, $L$ tool travel length, $f$ feed per revolution or stroke, $N$ rotational speed or strokes per minute.

---

# 6. Machine Design / Machine Elements – Missing Points

## 6.1 Power screws
**Technical definition:** A power screw is a screw mechanism used to convert rotary motion into linear motion for lifting or force transmission.

**Exam-focused facts:**
- Square threads are preferred for power transmission due to low friction.
- Screw jack and lead screw are common applications.
- Self-locking occurs when helix angle is smaller than friction angle.
- Efficiency of power screw depends on thread geometry and friction.

## 6.2 Journal bearing basics
**Technical definition:** A journal bearing is a sliding contact bearing in which a rotating shaft is supported on a thin film of lubricant.

**Exam-focused facts:**
- It mainly supports radial load.
- Hydrodynamic lubrication develops pressure due to shaft rotation.
- Bearing performance depends on viscosity, speed, clearance, and load.
- Excessive temperature rise indicates lubrication problem.

## 6.3 Belt tension ratio
**Technical definition:** Belt tension ratio is the relation between tight-side tension and slack-side tension required for power transmission by friction.

**Exam-focused facts:**
- Larger arc of contact increases power transmission capacity.
- V-belt has higher effective friction due to wedge action.
- Centrifugal tension becomes important at high belt speed.
- Power transmitted depends on difference between tight-side and slack-side tensions.

**Formula:**
- $\frac{T_1}{T_2} = e^{\mu\theta}$: $T_1$ tight-side tension, $T_2$ slack-side tension, $\mu$ coefficient of friction, $\theta$ angle of contact in radians.

## 6.4 Gear terminology basics
**Technical definition:** Gear terminology is the standardized set of terms used to define dimensions and geometry of gear teeth.

**Exam-focused facts:**
- Pitch circle is the imaginary circle that rolls without slipping with mating gear.
- Module is pitch diameter divided by number of teeth.
- Pressure angle affects force components between meshing teeth.
- Addendum and dedendum define tooth height above and below pitch circle.

**Formula:**
- $m = \frac{D}{T}$: $m$ module, $D$ pitch circle diameter, $T$ number of teeth.

## 6.5 Rivet efficiency
**Technical definition:** Efficiency of a riveted joint is the ratio of strength of the joint to the strength of the uncut solid plate.

**Exam-focused facts:**
- Joint may fail by tearing of plate, shearing of rivet, or crushing.
- Efficiency is always less than 100 percent in practice.
- Higher pitch may increase tearing tendency.
- Rivet design aims at balanced strength of failure modes.

**Formula:**
- $\eta = \frac{\text{strength of joint}}{\text{strength of solid plate}}\times 100$: $\eta$ joint efficiency, numerator is least joint strength, denominator is strength of uncut plate.

## 6.6 Weld strength basics
**Technical definition:** Weld strength is the load carrying capacity of a welded joint based on throat area and allowable stress.

**Exam-focused facts:**
- Fillet weld strength depends on throat thickness.
- Welds may carry direct load, bending, shear, or torsion.
- Eccentric loading is important in bracket weld problems.
- Proper weld size ensures safety without excess material.

**Formula:**
- $P = \tau A_t$: $P$ permissible load, $\tau$ allowable shear stress in weld, $A_t$ throat area of weld.

---

# 7. Metrology – Missing Points

## 7.1 Sine bar
**Technical definition:** A sine bar is a precision instrument used for accurate angle measurement or angle setting using slip gauges.

**Exam-focused facts:**
- It works on the trigonometric sine principle.
- It is generally used with slip gauges and a surface plate.
- It gives accurate results for small to moderate angles.
- Roller center distance is a standard known value.

**Formula:**
- $\sin\theta = \frac{h}{L}$: $\theta$ angle to be measured or set, $h$ slip gauge height, $L$ center distance between sine bar rollers.

## 7.2 Angle measurement basics
**Technical definition:** Angle measurement is the determination of angular displacement between two lines or surfaces.

**Exam-focused facts:**
- Bevel protractor is a direct angle measuring instrument.
- Sine bar gives higher precision than bevel protractor.
- Angle gauges are used for comparative angle setting.
- Angular measurement is important in tool room and inspection work.

## 7.3 Gear tooth measurement basics
**Technical definition:** Gear tooth measurement is the inspection of gear tooth dimensions to ensure correct meshing and transmission accuracy.

**Exam-focused facts:**
- Tooth thickness is an important measured parameter.
- Chordal thickness method is commonly used.
- Constant chord method is used for production checks.
- Gear errors cause noise, vibration, and poor power transmission.

## 7.4 Screw thread measurement basics
**Technical definition:** Screw thread measurement is the inspection of thread elements such as pitch, diameter, and angle for interchangeability.

**Exam-focused facts:**
- Major, minor, and pitch diameters are important thread dimensions.
- Two-wire and three-wire methods are used for pitch diameter measurement.
- Thread plug and ring gauges are used in inspection.
- Effective diameter is the functional diameter of the thread.

---

# 8. Engineering Materials and Metallurgy – Missing Points

## 8.1 Crystal structure basics
**Technical definition:** Crystal structure is the regular geometric arrangement of atoms in a crystalline solid.

**Exam-focused facts:**
- BCC, FCC, and HCP are common metallic crystal structures.
- FCC metals are generally more ductile than BCC at room temperature.
- Crystal structure affects slip, strength, and ductility.
- Atomic packing factor differs for different crystal structures.

## 8.2 Mechanical testing
**Technical definition:** Mechanical testing is the experimental evaluation of material properties under different types of loading.

**Exam-focused facts:**
- Tensile test gives yield strength, ultimate strength, and ductility.
- Hardness test indicates resistance to indentation.
- Impact test measures toughness under sudden load.
- Fatigue test evaluates behavior under fluctuating stress.

## 8.3 Creep
**Technical definition:** Creep is the slow permanent deformation of a material under constant stress over a long period, especially at elevated temperature.

**Exam-focused facts:**
- It is important in boilers, turbines, and high-temperature components.
- Creep has primary, secondary, and tertiary stages.
- Higher temperature and stress increase creep rate.
- Creep strength is a major criterion in material selection for hot service.

## 8.4 Fatigue
**Technical definition:** Fatigue is failure of a material under repeated or fluctuating stress at stress levels often below static strength.

**Exam-focused facts:**
- Fatigue failure usually starts at stress concentration points.
- It is progressive and sudden in final fracture.
- Endurance limit is important in ferrous materials.
- Surface finish strongly affects fatigue life.

## 8.5 Powder metallurgy
**Technical definition:** Powder metallurgy is a manufacturing process in which metal powders are compacted and sintered to produce components.

**Exam-focused facts:**
- It is suitable for porous and hard-to-machine materials.
- Material utilization is high because scrap is low.
- Sintering bonds particles below melting temperature.
- It is used for self-lubricating bearings and carbide tools.

## 8.6 Composite materials
**Technical definition:** Composite material is an engineered material made by combining two or more distinct constituents to obtain improved properties.

**Exam-focused facts:**
- Matrix and reinforcement are the basic constituents.
- Composites provide high strength-to-weight ratio.
- Fiber reinforced plastics are common composites.
- Properties can be tailored in a preferred direction.

---

# 9. Engineering Drawing – Missing Points

## 9.1 First-angle and third-angle projection
**Technical definition:** First-angle and third-angle projection are standardized methods of arranging orthographic views of an object.

**Exam-focused facts:**
- In first-angle projection, object lies between observer and plane.
- In third-angle projection, plane lies between observer and object.
- View positions differ between the two systems.
- Projection symbol identifies which method is used.

## 9.2 Development of surfaces
**Technical definition:** Development of surfaces is the unfolding of a 3D object surface into a 2D plane without distortion.

**Exam-focused facts:**
- It is used in sheet metal work.
- Development is common for cylinders, cones, prisms, and transition pieces.
- True length concept is important in development problems.
- It is used for fabrication layout and cutting pattern preparation.

## 9.3 Sections of solids
**Technical definition:** Section of solids is the representation of the shape obtained when a solid is cut by an imaginary plane.

**Exam-focused facts:**
- Apparent section and true shape are different concepts.
- Cutting plane orientation determines sectional shape.
- It is important in engineering drawing and fabrication.
- Sectional views improve internal detail clarity.

---

# 10. Industrial Engineering – Missing Points

## 10.1 Control charts basics
**Technical definition:** A control chart is a statistical quality control tool used to monitor whether a process remains in a state of statistical control.

**Exam-focused facts:**
- It contains center line, upper control limit, and lower control limit.
- Variable charts and attribute charts are major classes.
- Points outside control limits indicate assignable causes.
- Control limits are different from specification limits.

## 10.2 Forecasting basics
**Technical definition:** Forecasting is the estimation of future demand or events using past data and analytical methods.

**Exam-focused facts:**
- It is important in production planning and inventory control.
- Qualitative and quantitative forecasting methods are used.
- Moving average is a simple forecasting method.
- Forecast error should be monitored for planning accuracy.

## 10.3 Plant layout
**Technical definition:** Plant layout is the physical arrangement of machines, work centers, storage, and services within a factory.

**Exam-focused facts:**
- Product layout is suitable for mass production.
- Process layout is suitable for job or batch production.
- Good layout reduces material handling cost.
- Layout affects productivity, safety, and flexibility.

## 10.4 Material handling
**Technical definition:** Material handling is the movement, storage, protection, and control of materials within manufacturing and distribution systems.

**Exam-focused facts:**
- It should minimize cost, delay, and damage.
- Conveyors, cranes, trucks, and hoists are common equipment.
- Good material handling improves workflow and safety.
- Unit load concept improves efficiency.

---

# 11. Boilers / Compressors / Turbomachinery – Missing Points

## 11.1 Volumetric efficiency of compressor
**Technical definition:** Volumetric efficiency of a compressor is the ratio of actual volume of free air drawn into the cylinder to the piston displacement volume.

**Exam-focused facts:**
- Clearance volume reduces volumetric efficiency.
- Higher delivery pressure reduces volumetric efficiency.
- It is important in reciprocating compressor performance.
- Leakage also lowers volumetric efficiency.

**Formula:**
- $\eta_v = \frac{\text{actual intake volume}}{\text{swept volume}}$: $\eta_v$ volumetric efficiency, actual intake volume is suction air volume, swept volume is piston displacement.

## 11.2 Intercooling
**Technical definition:** Intercooling is the cooling of air between stages of multistage compression.

**Exam-focused facts:**
- It reduces work of compression.
- It improves compressor efficiency.
- Perfect intercooling brings air back to initial suction temperature.
- It also reduces discharge temperature of later stages.

## 11.3 Brayton cycle
**Technical definition:** Brayton cycle is the ideal cycle for gas turbine plants consisting of constant-pressure heat addition and rejection.

**Exam-focused facts:**
- It has two isentropic and two constant-pressure processes.
- It is the basic ideal cycle of gas turbine engines.
- Pressure ratio strongly affects cycle performance.
- Regeneration improves thermal efficiency.

**Formula:**
- $\eta = 1 - \frac{1}{r_p^{(\gamma-1)/\gamma}}$: $\eta$ Brayton efficiency, $r_p$ pressure ratio, $\gamma$ specific heat ratio.

---

# 12. Refrigeration / AC Load Related – Missing Points

## 12.1 Bypass factor
**Technical definition:** Bypass factor of a coil is the fraction of air that passes through the coil without being brought to apparatus dew point condition.

**Exam-focused facts:**
- Lower bypass factor means better coil effectiveness.
- It depends on coil surface area and air velocity.
- It is used in cooling and dehumidification calculations.
- Contact factor is equal to one minus bypass factor.

**Formula:**
- $BPF = \frac{t_2 - t_3}{t_1 - t_3}$: $BPF$ bypass factor, $t_1$ entering air temperature, $t_2$ leaving air temperature, $t_3$ coil surface or apparatus dew point temperature.

## 12.2 Apparatus dew point
**Technical definition:** Apparatus dew point is the effective surface temperature of a cooling coil at which dehumidification process line would meet the saturation curve on psychrometric chart.

**Exam-focused facts:**
- It is lower than leaving air dry bulb temperature.
- It is used in cooling coil analysis.
- Lower apparatus dew point gives more dehumidification.
- It depends on coil temperature and coil effectiveness.

---

# 13. Utility / Pumps / Piping – Missing Points

## 13.1 Pump operating point
**Technical definition:** Pump operating point is the condition at which pump head developed equals the head required by the piping system.

**Exam-focused facts:**
- It is found at the intersection of pump curve and system curve.
- Throttling changes the system curve and operating point.
- Improper operating point reduces efficiency.
- It is important in pump selection and troubleshooting.

## 13.2 System curve
**Technical definition:** System curve is the relation between flow rate and head required by a piping system.

**Exam-focused facts:**
- Static head remains constant with flow.
- Friction head increases approximately with square of flow rate.
- Total system head is static head plus friction head.
- System curve is used together with pump characteristic curve.

## 13.3 Valve coefficient basics
**Technical definition:** Valve coefficient is a measure of the flow capacity of a valve under specified pressure conditions.

**Exam-focused facts:**
- Higher valve coefficient indicates greater flow capacity.
- Valve sizing affects controllability and pressure drop.
- Control valves are selected based on required flow and differential pressure.
- Improper sizing can cause noise, cavitation, or poor control.

---

# 14. Maintenance Engineering – Missing Points

## 14.1 Reliability basics
**Technical definition:** Reliability is the probability that a component or system performs its required function without failure for a specified time under stated conditions.

**Exam-focused facts:**
- Reliability decreases with operating time in many practical systems.
- High reliability reduces maintenance and downtime.
- It is important in equipment selection and maintenance planning.
- Reliability and maintainability together affect availability.

## 14.2 Maintainability
**Technical definition:** Maintainability is the ease and speed with which a failed system can be restored to service.

**Exam-focused facts:**
- Good maintainability reduces repair time.
- Modular design improves maintainability.
- Accessibility of components is important.
- It is a key factor in plant availability.

## 14.3 Availability
**Technical definition:** Availability is the proportion of total time for which equipment remains in an operable condition.

**Exam-focused facts:**
- It depends on both reliability and maintainability.
- High downtime lowers availability.
- Preventive and predictive maintenance improve availability.
- Availability is important in continuous process industries.

**Formula:**
- $A = \frac{\text{uptime}}{\text{uptime} + \text{downtime}}$: $A$ availability, uptime is operating time, downtime is non-operating repair or waiting time.

---

# 15. Measurement / Error / Instrumentation – Missing Points

## 15.1 Measurement errors
**Technical definition:** Measurement error is the deviation of the measured value from the true value of the quantity.

**Exam-focused facts:**
- Gross errors occur due to human mistakes.
- Systematic errors occur due to instrument or method bias.
- Random errors vary unpredictably.
- Calibration reduces systematic error.

## 15.2 Accuracy and precision
**Technical definition:** Accuracy is closeness to true value, while precision is closeness of repeated measurements to each other.

**Exam-focused facts:**
- A set of measurements may be precise but not accurate.
- Accuracy is improved by proper calibration.
- Precision is related to repeatability.
- Both are important in metrology and quality control.

## 15.3 Sensitivity
**Technical definition:** Sensitivity is the ratio of change in instrument output to the corresponding change in input quantity.

**Exam-focused facts:**
- High sensitivity allows detection of small changes.
- Excessive sensitivity may amplify noise in some systems.
- Sensitivity differs from accuracy.
- It is a key static characteristic of instruments.

---

# 16. Numerical Formula Supplement

- $\tau = \frac{VQ}{Ib}$: beam shear stress relation.
- $EI\frac{d^2y}{dx^2} = M$: beam deflection differential equation.
- $\sigma = \frac{P}{A} \pm \frac{My}{I}$: combined stress relation.
- $U = \frac{\sigma^2}{2E}\times \text{Volume}$: strain energy in linear elastic member.
- $Q = C_d\frac{A_1A_2}{\sqrt{A_1^2-A_2^2}}\sqrt{2gh}$: venturimeter discharge.
- $Q = C_d A_o\sqrt{\frac{2gh}{1-\beta^4}}$: orificemeter discharge.
- $V = C\sqrt{2gh}$: pitot tube velocity relation.
- $Q = \frac{\pi \Delta P r^4}{8\mu L}$: Hagen–Poiseuille laminar flow equation.
- $\eta = \frac{W_t - W_p}{Q_{in}}$: Rankine cycle efficiency.
- $\omega = 0.622\frac{P_v}{P-P_v}$: humidity ratio.
- $\phi = \frac{P_v}{P_{vs}}$: relative humidity.
- $SHF = \frac{SH}{SH+LH}$: sensible heat factor.
- $T_m = \frac{L}{fN}$: machining time.
- $\frac{T_1}{T_2} = e^{\mu\theta}$: belt tension ratio.
- $m = \frac{D}{T}$: gear module.
- $\eta = \frac{\text{strength of joint}}{\text{strength of solid plate}}\times 100$: riveted joint efficiency.
- $P = \tau A_t$: weld permissible load.
- $\sin\theta = \frac{h}{L}$: sine bar relation.
- $\eta_v = \frac{\text{actual intake volume}}{\text{swept volume}}$: compressor volumetric efficiency.
- $\eta = 1 - \frac{1}{r_p^{(\gamma-1)/\gamma}}$: Brayton cycle efficiency.
- $BPF = \frac{t_2 - t_3}{t_1 - t_3}$: cooling coil bypass factor.
- $A = \frac{\text{uptime}}{\text{uptime} + \text{downtime}}$: equipment availability.