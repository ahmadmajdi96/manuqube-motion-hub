export type ProductId = "crew" | "edges" | "copilot";

export const crewModules = [
  { code: "AMS", name: "Asset Management", persona: "Atlas", role: "The Custodian", line: "Keeps every machine, tool and spare accounted for." },
  { code: "OMS", name: "Order Management", persona: "Orion", role: "The Dealmaker", line: "Turns customer demand into committed orders." },
  { code: "RMS", name: "Resource Management", persona: "Rhea", role: "The Allocator", line: "Puts the right people and capacity on the right job." },
  { code: "PLMS", name: "Product Lifecycle", persona: "Pallas", role: "The Architect", line: "Owns every revision from concept to retirement." },
  { code: "APS", name: "Advanced Planning & Scheduling", persona: "Apex", role: "The Strategist", line: "Sequences the plant minute by minute." },
  { code: "EMS", name: "Energy Management", persona: "Ember", role: "The Conserver", line: "Watches every kilowatt and cuts the waste." },
  { code: "MES", name: "Manufacturing Execution", persona: "Mason", role: "The Foreman", line: "Runs the work orders on the floor, live." },
  { code: "QMS", name: "Quality Management", persona: "Quinn", role: "The Inspector", line: "Catches defects before they ship." },
  { code: "WMS", name: "Warehouse Management", persona: "Wren", role: "The Keeper", line: "Knows where every pallet is, right now." },
] as const;

export const edgeStations = [
  { id: "EDG-01", name: "CNC Cell A", kind: "Machine monitor", oee: 87 },
  { id: "EDG-04", name: "Assembly Line 2", kind: "Operator terminal", oee: 92 },
  { id: "EDG-07", name: "Paint Booth", kind: "Process sensor hub", oee: 74 },
  { id: "EDG-09", name: "QC Vision Gate", kind: "Inspection station", oee: 96 },
  { id: "EDG-12", name: "Dock 3", kind: "Scan & ship kiosk", oee: 81 },
  { id: "EDG-15", name: "Boiler Room", kind: "Energy meter", oee: 68 },
] as const;

export const copilotPrompts = [
  "Why did OEE drop on Line 2 this morning?",
  "Reschedule order #4471 around the CNC maintenance window",
  "Show open quality holds older than 48 hours",
  "Forecast energy cost for next week's plan",
];

export const plants = ["Riyadh — Plant 01", "Dammam — Plant 02", "Jeddah — Assembly Hub"];

/** Root domain every product lives under, e.g. oms.manuqube.com. */
export const ROOT_DOMAIN = "manuqube.com";
export const moduleUrl = (code: string) => `https://${code.toLowerCase()}.${ROOT_DOMAIN}`;
export const edgesUrl = `https://edges.${ROOT_DOMAIN}`;
/** Copilot opens a new chat and submits `q` as the first message. */
export const copilotUrl = (text?: string) =>
  `https://copilot.${ROOT_DOMAIN}/app` + (text ? `?new=1&q=${encodeURIComponent(text)}` : "");
