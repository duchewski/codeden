import type { TranslationData } from "../locale";

/** Strings from the small components rendered inside settings sections. */
export const extraEn: TranslationData = {
  "modelsVisibility.title": "Models in the picker",
  "modelsVisibility.description":
    "Hide models you don't use. A hidden model still shows wherever it is already chosen.",
  "customModels.modelId": "Model id",
  "customModels.label": "Label (optional)",
  "customModels.title": "Custom models",
  "customModels.description":
    "Add a model id a provider doesn't list yet, such as a new model. It is sent to the provider as is; if the provider doesn't know it, the turn fails with the provider's error. Its effort levels are those of the provider's default model.",
  "providerHistory.title": "Provider apps",
  "providerHistory.description":
    "Some providers' own apps list every conversation on this machine as yours. CodeDen keeps the sessions it starts out of those lists.",
  "providerHistory.hideHelp":
    "New sessions are hidden when each turn ends. This hides the ones from before: only sessions CodeDen started, never your own. They are archived, not deleted, and CodeDen can still resume them.",
  "tokenSaver.title": "Token saver",
  "tokenSaver.defaultLevel": "Default level",
  "tokenSaver.defaultHelp":
    "Default: the level from Settings → General → Token saver for each role. Applies to sessions started or resumed after a change.",
  "voiceControls.pushToTalk": "Push-to-talk shortcut",
  "voiceControls.clearPushToTalk": "Clear push-to-talk",
  "voiceControls.quietHours": "Quiet hours",
  "voiceControls.quietHoursHelp": "Nothing is spoken in this window.",
  "voiceControls.quietStart": "Quiet hours start",
  "voiceControls.quietEnd": "Quiet hours end",
  "voiceControls.notSet": "Not set",
  "voiceLocal.whisperModel": "Whisper model",
  "voiceLocal.tryIt": "Try it",
  "voiceLocal.tryHelp": "Say a sentence after pressing Test.",
  "agentEnvironment.title": "Agent environment",
  "agentEnvironment.description":
    "Agent sessions run with CI=true, so installs and other commands never stop at a prompt nobody can answer. Your project's tools then act as they do in CI: Playwright won't reuse a running dev server, fails on test.only and retries failing tests; Yarn won't update the lockfile; Create React App fails the build on warnings. Turn it off for a project whose tools get in the way. Applies to agent sessions opened after the change; your terminals never get it.",
  "agentEnvironment.loadingProjects": "Loading projects",
  "networkPassword.title": "Network access password",
  "updates.mode": "Updates",
  "updates.off": "Off",
  "updates.notify": "Notify me",
  "updates.auto": "Install automatically",
};
