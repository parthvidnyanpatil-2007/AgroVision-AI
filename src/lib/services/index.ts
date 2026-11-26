import { DemoAssistantProvider } from "./assistantProvider";
import { RuleBasedRecommender } from "./cropRecommender";
import { DemoDetector } from "./diseaseDetector";

export const diseaseDetector = new DemoDetector();
export const cropRecommender = new RuleBasedRecommender();
export const assistantProvider = new DemoAssistantProvider();

export { DemoDetector, HttpDetector } from "./diseaseDetector";
export type { DiseaseDetector } from "./diseaseDetector";

export { ModelRecommender, RuleBasedRecommender } from "./cropRecommender";
export type { CropRecommender } from "./cropRecommender";

export {
  AssistantServiceError,
  DemoAssistantProvider,
} from "./assistantProvider";
export type { AssistantAskOptions, AssistantProvider } from "./assistantProvider";
