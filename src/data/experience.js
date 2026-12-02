// =====================================================================
//  EXPERIENCE DATA — drives the timeline on the Experience page.
//  List entries MOST RECENT FIRST (top of the file = top of the timeline).
//
//  Fields:
//    role         - your job title
//    organization - company, lab, or team
//    location     - city/state (optional; leave "" to hide)
//    dates        - any format you like, e.g. "Summer 2025" or "Jan to Jun 2025"
//    prose        - (optional) array of paragraph strings shown above the
//                   bullets (each string becomes its own paragraph)
//    links        - (optional) { label, items:[{ text, href, source? }] }
//                   external links shown after the bullets (open in a new tab)
//    bullets      - a few short lines: what you did + the impact
//                   (start each with an action verb: Built, Designed, Tested)
// =====================================================================
export const experiences = [
  {
    role: "Electrical Engineering Co-op",
    organization: "CPI Electron Device Business",
    location: "Beverly, MA",
    dates: "Jun to Dec 2026",
    prose: [
      "CPI Electron Device Business builds high-power RF and microwave components for radar, aerospace, medical device, and scientific systems. As the Electrical Engineering Co-op, I work across both design and manufacturing on a mixed-signal control board and the RF unit it goes into, from prototype bring-up and schematic redesign in OrCAD X Capture to RF testing, production rework, and formal change documentation.",
      "My main project is improving a board that already works. It passes test and meets spec, so every change needs at least one clear reason backed by data. I audited every IC on the board against its datasheet operating limits, found places to add margin, and bench-tested the first change on the prototype. Another lesson came from the test floor. Two layout requirements for the next revision came from the lead test technician, who knows what the hardware goes through in test. Now before I finalize a change, I get input from people who regularly test the product.",
      "The biggest lesson I’ve learned has been to understand the entire system. Not just knowing my part of it, but also how it fits in the larger whole under different conditions, and constantly asking myself “Why is this here? Is this truly necessary?” For the circuit board I’m working on, this looks like how it interfaces with the RF circuit and how it behaves at different temperatures.",
    ],
    bullets: [
      "Brought up a legacy-replacement prototype of a mixed-signal control board, resolving 20 findings (supply current, floating inputs, pinout, pad sizing, BOM-to-schematic alignment) across prototype and legacy boards, and initiated a Rev 2 layout with every fix plus test points.",
      "Audited all 19 ICs on the board against datasheet operating limits in a design-for-excellence (DFX) review, working from OrCAD X Capture schematic, BOM, and netlist exports in Excel, and identified 3 with margin to add in DAC compliance headroom, op-amp stability, and logic-level interfaces.",
      "Bench-tested the first change on the prototype (3 resistor values, no parts added), cutting step-response overshoot 25% on a full-scale step and about 33% on a half-scale step, with a slower rise time as the expected trade-off, and confirmed the added DAC compliance headroom by measurement. Proposed further changes on paper, one removing 18 level-shifting resistors.",
      "Took 5 designs through layout with a board designer, setting criteria including test points, grounded mounting holes, and, from lead test technician input, pads sized for surge current and top-side placement for test access, and reviewing component placement before fabrication.",
      "Characterized the prototype's RF unit on a PNA (S-parameters, gain flatness, rejection, attenuation) at ambient, cold, and hot in a temperature chamber, ran high-power RF tests on traveling-wave tube (TWT) and magnetron setups, and submitted a first revision of its test procedure with step-level instructions, setup diagrams, and bench photos.",
      "Measured a log amp's RF-power-to-DC transfer curve with a signal generator and oscilloscope. Set up a switching-speed measurement using a pulse generator, crystal detector, and oscilloscope in place of a mixer and log amp, and wrote a select-at-test (SAT) resistor selection procedure for linearization.",
      "Root-caused a component-fit issue on a production RF/microwave PCB, recovered 5 boards with documented rework and a formal ECO, redesigned the schematic in OrCAD X Capture, built a test harness for the reworked boards, and took the new board through layout review to purchase requisition.",
      "Initiated and submitted 14 engineering change orders (ECOs) and updated 4 schematics. Derived form-fit-function (FFF) substitutes for long-lead and obsolete parts, bench-testing a substitute regulator input capacitor with before-and-after oscilloscope and DMM measurements, and specified a through-hole alternate for an out-of-stock resistor that passed low- and high-power test.",
      "Added 24 products to the division's design database for the department head, pulling electrical and mechanical specifications from customer specifications, drawings, and datasheets.",
    ],
    current:
      "Finishing validation of the first board change across temperature, testing the next two changes, and completing the high-power section of the test procedure.",
  },
  {
    role: "Spacecraft Technology Intern",
    organization: "NASA",
    location: "Remote (Mountain View, CA)",
    dates: "Jun to Aug 2025",
    prose: [
      "I interned remotely on a spacecraft technology team out of Mountain View, CA, turning subsystem data from NASA's Small Satellite Report into a searchable resource for researchers and industry partners.",
      "The Small Satellite Report is NASA's reference on the state of small spacecraft technology, and my job was making its data usable, which involved restructuring subsystem performance tables into query-ready datasets for a searchable system. It taught me how much value there is in unglamorous data work done carefully, and it was my first time contributing to something researchers and industry partners actually rely on.",
    ],
    bullets: [
      "Structured spacecraft subsystem performance and design tables from NASA's Small Satellite Report into query-ready datasets, supporting a searchable system that reduced data retrieval time by approximately 40%.",
    ],
  },
  {
    role: "Undergraduate Research Assistant",
    organization: "Northeastern University London",
    location: "London, UK",
    dates: "May to Aug 2025",
    prose: [
      "I worked remotely as a research assistant for my economics professor at NU London on a project studying the environmental impacts of US trade policy. This was my first experience with academic research and working with large datasets.",
    ],
    bullets: [
      "Analyzed 10+ global trade, emissions, and regulatory datasets spanning 195 countries across 33 years to quantify the environmental impacts of US trade policy, supporting a peer-reviewed publication.",
      "Compiled datasets for econometric modeling, including difference-in-differences analysis and GVAR data preparation, and synthesized literature on carbon leakage and the Pollution Haven Hypothesis.",
    ],
  },
  {
    role: "Holiday Pop-Up Store Manager and Teaching Assistant",
    organization: "Martha's Vineyard Regional High School",
    location: "Oak Bluffs, MA",
    dates: "Sep to Dec 2023",
    prose: [
      "Before college, I organized and ran my high school's holiday pop-up store. It was my first experience putting together a team and managing every part of a project from beginning to end.",
      "The idea for the store came from the business and marketing classes I took. It grew into a four-day retail operation, with products made by students, consignment deals with local island vendors, and a team of classmates volunteering to help. In addition to running the store, I led a group that presented our project to the Board of Education. This experience gave me my first real understanding of what it takes for a business to survive, since we had to cover all our costs before the store could reopen the following year.",
    ],
    bullets: [
      "Managed a 4-day holiday retail operation generating $11,000+ in sales, coordinating with 10 local vendors on consignment agreements and recruiting 30+ student volunteers.",
      "Negotiated vendor partnerships, developed a pricing strategy without historical sales data, and implemented POS systems, returning $1,000 in profit to school programs.",
    ],
    links: {
      label: "Read and hear more:",
      items: [
        {
          text: "Students Bring Business Savvy to Holiday Pop-Up Shop",
          href: "https://vineyardgazette.com/news/2023/11/30/students-bring-business-savvy-holiday-pop-shop",
          source: "The Vineyard Gazette",
          thumb: "/press/gazette-thumb.jpg",
        },
        {
          text: "The Vineyard Current segment on the Holiday Pop-Up Market",
          href: "https://soundcloud.com/mvyradio/the-vineyard-current-segment-from-december-3rd-2023-mvrhs-holiday-pop-up-market",
          source: "MVYRADIO, Dec 2023",
          thumb: "/press/mvy-thumb.png",
        },
      ],
    },
  },
];
