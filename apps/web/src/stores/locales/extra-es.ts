import type { TranslationData } from "../locale";

/** Spanish strings from components inside settings sections. */
export const extraEs: TranslationData = {
  "modelsVisibility.title": "Modelos en el selector",
  "modelsVisibility.description":
    "Oculta modelos que no usas. Un modelo oculto sigue apareciendo donde ya estaba elegido.",
  "customModels.modelId": "ID del modelo",
  "customModels.label": "Etiqueta (opcional)",
  "customModels.title": "Modelos personalizados",
  "customModels.description":
    "Añade un ID de modelo que un proveedor aún no lista, como uno nuevo. Se envía al proveedor tal cual; si no lo conoce, el turno falla con el error del proveedor. Sus niveles de esfuerzo son los del modelo predeterminado del proveedor.",
  "providerHistory.title": "Aplicaciones de proveedores",
  "providerHistory.description":
    "Las propias aplicaciones de algunos proveedores enumeran cada conversación de esta máquina como tuya. CodeDen mantiene fuera de esas listas las sesiones que inicia.",
  "providerHistory.hideHelp":
    "Las sesiones nuevas se ocultan al terminar cada turno. Esto oculta las anteriores: solo sesiones iniciadas por CodeDen, nunca las tuyas. Se archivan, no se eliminan, y CodeDen puede reanudarlas.",
  "tokenSaver.title": "Ahorro de tokens",
  "tokenSaver.defaultLevel": "Nivel predeterminado",
  "tokenSaver.defaultHelp":
    "Predeterminado: el nivel de Configuración → General → Ahorro de tokens para cada rol. Aplica a sesiones iniciadas o reanudadas tras un cambio.",
  "voiceControls.pushToTalk": "Atajo de push-to-talk",
  "voiceControls.clearPushToTalk": "Borrar push-to-talk",
  "voiceControls.quietHours": "Horas de silencio",
  "voiceControls.quietHoursHelp": "No se dice nada en este intervalo.",
  "voiceControls.quietStart": "Inicio del silencio",
  "voiceControls.quietEnd": "Fin del silencio",
  "voiceControls.notSet": "Sin definir",
  "voiceLocal.whisperModel": "Modelo Whisper",
  "voiceLocal.tryIt": "Probar",
  "voiceLocal.tryHelp": "Di una frase después de pulsar Probar.",
  "agentEnvironment.title": "Entorno del agente",
  "agentEnvironment.description":
    "Las sesiones de agente se ejecutan con CI=true, así que las instalaciones y otros comandos nunca se detienen en un prompt que nadie puede responder. Tus herramientas actúan como en CI: Playwright no reutiliza un servidor de desarrollo en marcha, falla en test.only y reintenta las pruebas fallidas; Yarn no actualiza el lockfile; Create React App falla la compilación con avisos. Desactívalo para un proyecto cuyas herramientas estorben. Aplica a sesiones abiertas tras el cambio; tus terminales nunca se afectan.",
  "agentEnvironment.loadingProjects": "Cargando proyectos",
  "networkPassword.title": "Contraseña de acceso a red",
  "updates.mode": "Actualizaciones",
  "updates.off": "Desactivado",
  "updates.notify": "Avisarme",
  "updates.auto": "Instalar automáticamente",
};
