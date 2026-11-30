import type { TranslationData } from "../locale";

/** Portuguese (Brazilian) strings from components inside settings sections. */
export const extraPtBR: TranslationData = {
  "modelsVisibility.title": "Modelos no seletor",
  "modelsVisibility.description":
    "Oculte modelos que você não usa. Um modelo oculto ainda aparece onde já foi escolhido.",
  "customModels.modelId": "ID do modelo",
  "customModels.label": "Rótulo (opcional)",
  "customModels.title": "Modelos personalizados",
  "customModels.description":
    "Adicione um ID de modelo que um provedor ainda não lista, como um modelo novo. Ele é enviado ao provedor sem alterações; se o provedor não o conhecer, a jogada falha com o erro do provedor. Seus níveis de esforço são os do modelo padrão do provedor.",
  "providerHistory.title": "Aplicativos dos provedores",
  "providerHistory.description":
    "Os aplicativos próprios de alguns provedores listam todas as conversas nesta máquina como suas. O CodeDen mantém as sessões que inicia fora dessas listas.",
  "providerHistory.hideHelp":
    "Novas sessões são ocultadas no fim de cada jogada. Isto oculta as anteriores: apenas sessões iniciadas pelo CodeDen, nunca as suas. Elas são arquivadas, não excluídas, e o CodeDen ainda pode retomá-las.",
  "tokenSaver.title": "Economia de tokens",
  "tokenSaver.defaultLevel": "Nível padrão",
  "tokenSaver.defaultHelp":
    "Padrão: o nível de Configurações → Geral → Economia de tokens para cada função. Vale para sessões iniciadas ou retomadas após uma alteração.",
  "voiceControls.pushToTalk": "Atalho de push-to-talk",
  "voiceControls.clearPushToTalk": "Limpar push-to-talk",
  "voiceControls.quietHours": "Horários de silêncio",
  "voiceControls.quietHoursHelp": "Nada é falado neste intervalo.",
  "voiceControls.quietStart": "Início do silêncio",
  "voiceControls.quietEnd": "Fim do silêncio",
  "voiceControls.notSet": "Não definido",
  "voiceLocal.whisperModel": "Modelo Whisper",
  "voiceLocal.tryIt": "Experimentar",
  "voiceLocal.tryHelp": "Diga uma frase após pressionar Testar.",
  "agentEnvironment.title": "Ambiente do agente",
  "agentEnvironment.description":
    "Sessões de agente executam com CI=true, então instalações e outros comandos nunca param num prompt que ninguém pode responder. As ferramentas do seu projeto agem como em CI: o Playwright não reutiliza um servidor de desenvolvimento ativo, falha em test.only e repete testes que falham; o Yarn não atualiza o lockfile; o Create React App falha na compilação com avisos. Desligue para um projeto cujas ferramentas atrapalhem. Vale para sessões abertas após a alteração; seus terminais nunca são afetados.",
  "agentEnvironment.loadingProjects": "Carregando projetos",
  "networkPassword.title": "Senha de acesso à rede",
  "updates.mode": "Atualizações",
  "updates.off": "Desligado",
  "updates.notify": "Avisar-me",
  "updates.auto": "Instalar automaticamente",
};
