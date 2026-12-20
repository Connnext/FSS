export type NavGroupId = 'overview' | 'scenarios' | 'architecture' | 'data' | 'delivery';

export type SectionId =
  | 's1'
  | 's2'
  | 's3'
  | 's4'
  | 's5'
  | 's6'
  | 's7'
  | 's8'
  | 's9'
  | 's10'
  | 's11'
  | 's12'
  | 's13'
  | 's15'
  | 's16'
  | 's17';

export interface DraftReviewNote {
  severity: 'ok' | 'improve' | 'fix';
  title: string;
  detail: string;
}

export interface SectionMeta {
  id: SectionId;
  num: string;
  title: string;
  shortTitle: string;
  lecture: string;
  group: NavGroupId;
  sourceAuthor?: 'GorevMA' | 'New';
  rubricChecks: string[];
  reviewNotes?: DraftReviewNote[];
}

export interface FunctionalItem {
  id: string;
  text: string;
  actor: string;
  scenarios: string[];
  bbwBlocks: string[];
  inMvp: boolean;
  reviewNote?: string;
}

export interface DomainTerm {
  term: string;
  meaning: string;
  contrast?: string;
  usedIn: string;
  isAddedSuggestion?: boolean;
}

export interface OutOfMvpItem {
  title: string;
  reason: string;
  category: 'other_system' | 'rework_later' | 'easy_growth';
  categoryLabel: string;
}

export interface GrowthOption {
  id: string;
  condition: string;
  structuralChange: string;
  readyInArch: string;
}

export interface SequenceMessage {
  from: string;
  to: string;
  label: string;
  kind?: 'sync' | 'async' | 'reply' | 'self';
  frame?: 'alt_start' | 'alt_else' | 'alt_end' | 'loop_start' | 'loop_end';
  frameLabel?: string;
}

export interface ScenarioStep {
  num: number;
  actor: string;
  action: string;
  systemResponse: string;
  bbwBlock: string;
  bbwTags?: string[];
  isAlt?: boolean;
}

export interface ScenarioItem {
  id: string;
  code: string;
  title: string;
  kind: 'happy' | 'alt';
  actors: string[];
  precondition: string;
  result: string;
  altNote?: string;
  steps: ScenarioStep[];
  entities: string[];
  screenIds: string[];
  transitions: string[];
  participants: string[];
  sequence: SequenceMessage[];
}

export interface QualityBranch {
  priority: number;
  name: string;
  isoCategory: string;
  normOwner: string;
  description: string;
  metric: string;
  verification: string;
  sacrificedFor?: string;
}

export interface QualityConflict {
  pair: string;
  decision: string;
  mechanism: string;
}

export interface BbwBlock {
  id: string;
  num: number;
  name: string;
  layer: 'business' | 'application' | 'technology';
  responsibility: string;
  inputData: string;
  outputData: string;
  interfaces: string[];
  ownerTeam: string;
  nodeId: string;
  scenariosCovered: string[];
  addedAfterReview?: boolean;
  subFunctions: string[];
}

export interface ScenarioBlockMapRow {
  scenarioTag: string;
  moduleId: string;
  moduleName: string;
  scenarios: string;
}

export interface Section8Boundary {
  title: string;
  detail: string;
}

export interface DraftDiagramAudit {
  id: string;
  figNum: string;
  title: string;
  draftImagePath: string;
  flaws: string[];
  fixes: string[];
}

export interface DeploymentNode {
  id: string;
  name: string;
  kind: string;
  zone: 'public' | 'dmz' | 'internal' | 'premise' | 'external';
  specs: string;
  artifacts: string[];
  bbwBlocks: string[];
  protocols: string;
  purpose: string;
}

export interface UmlEntity {
  id: string;
  name: string;
  pkg: string;
  stereotype?: string;
  attributes: string[];
  note?: string;
  usedInScenarios: string[];
  x: number;
  y: number;
  w: number;
}

export interface UmlRelation {
  from: string;
  to: string;
  fromCard: string;
  toCard: string;
  label: string;
  kind: 'assoc' | 'comp' | 'aggr' | 'inherit';
  explanation: string;
  waypoints?: [number, number][];
  labelDx?: number;
  labelDy?: number;
}

export interface StateNode {
  id: string;
  label: string;
  entry?: string;
  kind: 'start' | 'normal' | 'final' | 'warn';
  x: number;
  y: number;
}

export interface StateTransition {
  id: string;
  from: string;
  to: string;
  trigger: string;
  caption: string;
  diagramLabel?: string;
  labelDy?: number;
  guard?: string;
  action?: string;
  scenario: string;
  eventText: string;
  postingClass?: string;
}

export interface StateMachineDef {
  id: string;
  objectName: string;
  description: string;
  initialState: string;
  states: StateNode[];
  transitions: StateTransition[];
}

export interface AccountingAccount {
  id: string;
  name: string;
  analytics: string[];
  activity: 'active' | 'passive' | 'external';
  unit: 'л' | '₽';
  contour: 'materials' | 'money';
  signRule: string;
  redBalanceNote?: string;
}

export interface AccountingEventTemplate {
  id: string;
  title: string;
  description: string;
  postingClass: string;
  creditAccountId: string;
  debitAccountId: string;
  amount: number;
  unit: 'л' | '₽';
  docType: string;
  analyticsTag: string;
  sourceTransition?: string;
}

export interface TechChoice {
  component: string;
  technology: string;
  role: string;
  rationale: string;
  checkedBy: string;
}

export interface TeamUnit {
  id: string;
  name: string;
  shortTitle: string;
  size: string;
  roles: string[];
  ownedBlocks: string[];
  interaction: string;
}

export interface Milestone {
  id: string;
  plateau: string;
  version: string;
  timeframe: string;
  eventLabel: string;
  gapBefore?: string;
  demoResult: string;
  deliverables: string[];
  workPackages: string[];
  dependsOn: string;
  isMvp?: boolean;
}

export interface TeamProcessItem {
  area: string;
  rule: string;
}

export interface DeploymentEnvRow {
  area: string;
  description: string;
}
