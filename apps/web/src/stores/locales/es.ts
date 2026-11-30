import type { TranslationData } from "../locale";

/** Spanish translations. */
export const es: TranslationData = {
  // Settings section titles
  "settings.section.appearance": "Apariencia",
  "settings.section.followups": "Sugerencias de follow-up",
  "settings.section.agent_sessions": "Sesiones de agente",
  "settings.section.background_work": "Trabajo en segundo plano",
  "settings.section.worktrees": "Árboles de trabajo",
  "settings.section.providers": "Proveedores instalados",
  "settings.section.defaults_per_role": "Predeterminados por rol",
  "settings.section.autonomy": "Permisos por defecto",
  "settings.section.utility_model": "Modelo de utilidad",
  "settings.section.language": "Idioma",
  "settings.section.updates": "Actualizaciones",

  // Theme options
  "theme.dark": "Oscuro",
  "theme.light": "Claro",
  "theme.system": "Sistema",
  "theme.help": "Oscuro es el predeterminado; claro lo refleja.",

  // General settings
  "followups.show_help":
    "Las sugerencias de próximos prompts aparecen como chips cuando se completa un turno.",
  "agent_sessions.help":
    "Lo que hace CodeDen por su cuenta para mantener activas las sesiones de agente.",
  "worktrees.help":
    "Archivar una sesión elimina su árbol de trabajo, a menos que tenga cambios sin confirmar. Las ramas y puntos de control se conservan, y un árbol limpio se recrea cuando vuelves a mensajear la sesión.",
  "updates.help": "Cómo CodeDen verifica e instala nuevas versiones.",
  "language.help": "Elija su idioma preferido para la interfaz.",
  "language.title": "Idioma",
  "language.label": "Idioma de la interfaz",
  "language.help_text": "Elija su idioma preferido para la interfaz.",
  "general.theme": "Tema",
  "general.show_followups": "Mostrar sugerencias de follow-up",
  "general.send_on_click": "Enviar al hacer clic",
  "general.send_on_click_help":
    "Desactivado: un clic rellena el compositor para que edites primero.",
  "general.pr_feedback": "Reenviar comentarios de pull request",
  "general.retry_failures": "Reintentar tras fallos pasajeros",
  "general.automations": "Automatizaciones",
  "general.automations_help":
    "Interruptor general. Cada automatización sigue desactivada hasta que la actives.",
  "general.kill_switch": "Interruptor general de la fábrica",
  "general.kill_switch_on": "Activado: no se ejecuta ningún bucle de fábrica de proyecto.",
  "general.kill_switch_off":
    "Detiene todos los bucles de fábrica y todas las sesiones de agente a la vez.",
  "general.clean_worktrees": "Limpiar árboles de trabajo inactivos",
  "general.clean_worktrees_help":
    "Omite sesiones con pull request abierto y árboles con cambios sin confirmar.",
  "general.inactive_for": "Inactivo durante",
  "general.inactive_help": "Días sin actividad antes de la limpieza.",
  "general.days": "días",

  // Providers
  "providers.roles.orchestrator.label": "Orquestador",
  "providers.roles.orchestrator.help": "Tu puerta de entrada entre proyectos.",
  "providers.roles.pm.label": "Gerentes de proyecto",
  "providers.roles.pm.help": "Triaje, planificación y seguimiento por proyecto.",
  "providers.roles.agent.label": "Sesiones de agente",
  "providers.roles.agent.help": "Predeterminado para nuevas sesiones de codificación.",
  "providers.installed.title": "Proveedores instalados",
  "providers.installed.description":
    "Detectados en esta máquina y reutilizados con sus propios inicios de sesión.",
  "providers.installed.summary": "{models} modelos · {capabilities} capacidades",
  "providers.installed.ready": "Listo",
  "providers.defaults.title": "Predeterminados por rol",
  "providers.defaults.description":
    "Cada rol puede usar cualquier proveedor. Cambiar el proveedor del orquestador o de los gerentes de proyecto inicia una conversación nueva para ellos en el próximo mensaje.",
  "providers.defaults.auto_placeholder": "Automático",
  "providers.defaults.auto_footer":
    "Automático: el primer proveedor listo y su modelo predeterminado",
  "providers.auto_switch.label": "Cambiar de proveedor automáticamente al alcanzar un límite",
  "providers.auto_switch.help":
    "Cuando el proveedor del orquestador o de un gerente de proyecto alcanza su límite de uso, CodeDen los mueve a otro proveedor listo, reenvía tu mensaje y lo dice en su chat y en la bandeja de entrada. Vuelven cuando se reinicia el límite. Desactivado: el turno falla y espera por ti.",

  // Autonomy
  "autonomy.default_permissions.title": "Permisos por defecto",
  "autonomy.default_permissions.description":
    "De Solo lectura a Total, asignado a la aplicación nativa de cada proveedor. Anula por proyecto, sesión y automatización.",
  "autonomy.default_permissions.recommended": "recomendado",
  "autonomy.risky_actions.label": "Acciones arriesgadas",
  "autonomy.risky_actions.help":
    "Escrituras fuera del árbol de trabajo, force pushes, borrado de ramas, instalaciones globales, hosts de red no listados y acceso a secretos siempre van a tu bandeja de entrada en Automático.",
  "autonomy.risky_actions.always_ask": "Preguntar siempre",

  // Utility model
  "utility.section.title": "Modelo de utilidad",
  "utility.section.description":
    "Un modelo pequeño y barato para tareas secundarias. Se ejecuta a través de un proveedor instalado, sin clave de API extra. También escribe resúmenes de lectura en voz alta, elegidos en Voz.",
  "utility.model.label": "Modelo",
  "utility.model.auto_placeholder": "Automático (el más pequeño disponible)",
  "utility.model.auto_footer": "Automático: el modelo más pequeño disponible",
  "utility.jobs.followups.label": "Sugerencias de follow-up",
  "utility.jobs.followups.help": "Cuando el agente no sugirió ninguna por su cuenta.",
  "utility.jobs.sessionTitles.label": "Títulos de sesión",
  "utility.jobs.sessionTitles.help": "Títulos cortos a partir del primer mensaje.",
  "utility.jobs.noticeSummaries.label": "Resúmenes de avisos",
  "utility.jobs.noticeSummaries.help":
    "Resúmenes de una línea en los avisos del gerente de proyecto.",
  "utility.jobs.handoffSummaries.label": "Resúmenes de traspaso",
  "utility.jobs.handoffSummaries.help":
    "Lo que hizo una sesión, en el resumen de un traspaso. Desactivado: su última respuesta.",

  // GitHub
  "github.section.title": "GitHub",
  "github.section.description":
    "Issues, pull requests, comprobaciones y evidencias usan el token de la CLI de GitHub (`gh auth token`), leído en tiempo de ejecución y nunca almacenado.",
  "github.connection.label": "Conexión",
  "github.connection.signed_in": "Sesión iniciada{login} vía {source}.",
  "github.connection.source.keychain": "el llavero del sistema",
  "github.connection.source.cli": "la CLI de GitHub",
  "github.connection.checking": "Comprobando…",
  "github.connection.connected": "Conectado",
  "github.connection.not_connected": "No conectado",
  "github.connection.recheck": "Volver a comprobar",
  "github.projects.no_remote": "Sin remoto de GitHub",
  "github.projects.issue_pr_flow": "Flujo de issues y PRs",
  "github.projects.local_only": "Solo local",

  // Voice
  "voice.test.sample_sentence":
    "La inestabilidad del checkout está corregida y verificada con cincuenta ejecuciones verdes.",
  "voice.test.error": "No se pudo reproducir la voz",
  "voice.dictation.title": "Dictado",
  "voice.dictation.description":
    "Voz a texto en el compositor. Alterna con {shortcut} o mantén un atajo de push-to-talk.",
  "voice.dictation.engine.label": "Motor",
  "voice.dictation.engine.browser_available": "El motor del navegador funciona en Chrome y Edge.",
  "voice.dictation.engine.browser_unavailable": "El reconocimiento de voz no está disponible aquí.",
  "voice.dictation.engine.use_local": "Usar local (Whisper)",
  "voice.dictation.engine.browser_unavailable_tail":
    ", que se ejecuta en esta máquina, o un motor en la nube.",
  "voice.dictation.engine.local_help":
    "Ejecuta Whisper en esta máquina a través del servidor de CodeDen; el audio nunca sale de ella.",
  "voice.dictation.engine.cloud_help":
    "Transcribe cada frase a través del servidor de CodeDen al hacer una pausa, para que el texto aparezca mientras hablas.",
  "voice.dictation.engine.add_key": "Añade la clave {provider} abajo para usar este motor.",
  "voice.dictation.engine.option.browser": "Navegador",
  "voice.dictation.engine.option.browser_unavailable": "Navegador (no disponible)",
  "voice.dictation.engine.option.local": "Local (Whisper)",
  "voice.dictation.engine.option.elevenlabs": "ElevenLabs",
  "voice.dictation.engine.option.openai": "OpenAI",
  "voice.dictation.language.label": "Idioma",
  "voice.dictation.language.browser_help":
    "Déjalo en automático para seguir el idioma del navegador.",
  "voice.dictation.language.help":
    "Automático detecta el idioma hablado. Los modelos Whisper solo en inglés siempre usan inglés.",
  "voice.dictation.language.auto": "Automático",
  "voice.dictation.push_to_talk.label": "Push-to-talk",
  "voice.dictation.push_to_talk.help":
    "Mantén pulsado para dictar, suelta para parar. Haz clic y pulsa una tecla con {mod} o {alt} (o una tecla F).",
  "voice.dictation.openai_key.label": "Clave de API de OpenAI",
  "voice.dictation.openai_key.help":
    "Compartida con OpenAI Images. Almacenada en el llavero del sistema.",
  "voice.dictation.openai_key.field_label": "Clave OpenAI",
  "voice.read_aloud.title": "Lectura en voz alta",
  "voice.read_aloud.description":
    "Lee el mensaje final de un agente cuando cualquier sesión termina un turno, sin código ni markdown.",
  "voice.read_aloud.enabled.label": "Leer mensajes finales en voz alta",
  "voice.read_aloud.enabled.help":
    "Los mensajes suenan uno tras otro; desactivarlo detiene el actual. Silencia sesiones individuales en su pestaña Detalles.",
  "voice.read_aloud.content.label": "Qué leer",
  "voice.read_aloud.content.summary_help":
    "Un resumen de una o dos frases del modelo de utilidad: qué se hizo y si te necesita.",
  "voice.read_aloud.content.full_help":
    "El mensaje final completo, hasta {max} caracteres (unos cinco minutos).",
  "voice.read_aloud.content.option.summary": "Resumen",
  "voice.read_aloud.content.option.full": "Mensaje completo",
  "voice.read_aloud.announce.label": "Decir quién habla",
  "voice.read_aloud.announce.help":
    "Empieza cada mensaje diciendo de quién es, como el gerente de proyecto o el título de una sesión.",
  "voice.read_aloud.engine.label": "Motor",
  "voice.read_aloud.engine.option.browser": "Navegador (gratis)",
  "voice.read_aloud.engine.option.elevenlabs": "ElevenLabs",
  "voice.read_aloud.voice.label": "Voz",
  "voice.read_aloud.voice.add_key": "Añade tu clave de ElevenLabs abajo para cargar sus voces.",
  "voice.read_aloud.voice.default_cloud": "Voz predeterminada",
  "voice.read_aloud.voice.default_system": "Predeterminada del sistema",
  "voice.read_aloud.voice.test": "Probar",
  "voice.read_aloud.only_unfocused.label": "Solo cuando la pestaña no está enfocada",
  "voice.read_aloud.elevenlabs_key.label": "Clave de API de ElevenLabs",
  "voice.read_aloud.elevenlabs_key.help":
    "Opcional, para voces y dictado de ElevenLabs. Almacenada en el llavero del sistema.",
  "voice.read_aloud.elevenlabs_key.field_label": "Clave ElevenLabs",

  // Image generation
  "images.section.title": "Generación de imágenes",
  "images.section.description":
    "Cada agente recibe una herramienta generate_image, dirigida al motor que elijas aquí.",
  "images.engines.active": "activo",
  "images.engines.ready": "Listo",
  "images.engines.unavailable": "No disponible",
  "images.engines.checking": "Comprobando motores…",
  "images.engine.label": "Motor",
  "images.engine.agents_use": "Los agentes usan {engine}.",
  "images.engine.no_engine":
    "No hay ningún motor disponible, así que la herramienta se oculta a los agentes.",
  "images.engine.auto_help":
    "Automático usa Codex cuando ha iniciado sesión. Ninguno oculta la herramienta a los agentes.",
  "images.engine.global_select_label": "Motor global de imágenes",
  "images.default_size.label": "Tamaño predeterminado",
  "images.default_size.option.square": "Cuadrado",
  "images.default_size.option.landscape": "Horizontal",
  "images.default_size.option.portrait": "Vertical",
  "images.quality.label": "Calidad",
  "images.quality.option.auto": "Automático",
  "images.quality.option.low": "Baja",
  "images.quality.option.medium": "Media",
  "images.quality.option.high": "Alta",
  "images.daily_cap.label": "Límite diario",
  "images.daily_cap.help":
    "Máximo de imágenes por día en todos los agentes. 0 desactiva la generación.",
  "images.daily_cap.help_with_usage": "{total} generadas hoy · 0 desactiva la generación.",
  "images.daily_cap.aria_label": "Límite diario de imágenes",
  "images.gemini_key.label": "Clave de API de Gemini",
  "images.gemini_key.help":
    "Para modelos de imagen de Gemini. Almacenada en el llavero del sistema.",
  "images.gemini_key.field_label": "Clave Gemini",
  "images.openai_key.label": "Clave de API de OpenAI",
  "images.openai_key.help": "Para OpenAI Images (también usada en el dictado de OpenAI).",
  "images.openai_key.field_label": "Clave OpenAI",
  "images.test.label": "Probar el motor activo",
  "images.test.help": "Genera una imagen pequeña. Cuenta para el límite de hoy.",
  "images.override.title": "Anulación por proyecto",
  "images.override.description":
    "Un proyecto puede usar su propio motor y límite; los campos sin definir siguen la configuración global.",
  "images.override.project.label": "Proyecto",
  "images.override.project.choose": "Elige un proyecto",
  "images.override.engine.label": "Motor de este proyecto",
  "images.override.engine.select_label": "Motor de imágenes del proyecto",
  "images.override.daily_cap.label": "Límite diario del proyecto",
  "images.override.daily_cap.help": "Límite efectivo: {cap} · {used} hoy",
  "images.override.daily_cap.placeholder": "global",
  "images.override.remove.label": "Quitar la anulación",
  "images.override.remove.button": "Usar configuración global",

  // Notifications
  "notifications.section.title": "Notificaciones",
  "notifications.section.description": "Cómo te avisa CodeDen de que algo te espera.",
  "notifications.toasts.label": "Avisos en la interfaz",
  "notifications.toasts.help":
    "Avisos en la interfaz para nuevos elementos de la bandeja en las categorías de abajo. Varios juntos se unen en uno solo.",
  "notifications.categories.label": "Avísame sobre",
  "notifications.categories.help":
    "Para avisos en la interfaz y notificaciones del sistema. Aprobaciones y preguntas siempre avisan; todo llega también a la bandeja.",
  "notifications.categories.needs_you.label": "Te necesita",
  "notifications.categories.needs_you.help":
    "PRs que solo una persona puede fusionar, decisiones de la fábrica marcadas para ti, conflictos, alertas de presupuesto.",
  "notifications.categories.failure.label": "Fallos",
  "notifications.categories.failure.help":
    "Ejecuciones fallidas de tus sesiones, bucle de fábrica pausado, regresión, árbol de trabajo que no se pudo eliminar.",
  "notifications.categories.factory.label": "Actividad de la fábrica",
  "notifications.categories.factory.help":
    "Lo que la fábrica gestiona por sí sola: sus decisiones, los PRs que revisa y fusiona, los fallos de sus sesiones, el resumen diario.",
  "notifications.categories.automation.label": "Automatizaciones",
  "notifications.categories.automation.help":
    "Resultados de automatizaciones y decisiones de triaje.",
  "notifications.sound.label": "Sonido cuando un agente te necesita",
  "notifications.sound.help":
    "Un tono breve cuando llega una aprobación o pregunta, incluso en segundo plano.",
  "notifications.sound.test": "Probar",
  "notifications.browser.label_system": "Notificaciones del sistema",
  "notifications.browser.label_browser": "Notificaciones del navegador",
  "notifications.browser.blocked": "Bloqueado en la configuración del navegador.",
  "notifications.browser.help_system": "Se muestra cuando la ventana de CodeDen no está enfocada.",
  "notifications.browser.help_browser": "Se muestra cuando la pestaña de CodeDen no está enfocada.",
  "notifications.browser.allow": "Permitir",
  "notifications.test.label": "Enviar una notificación de prueba",
  "notifications.test.toast_title": "Aprobación necesaria",
  "notifications.test.toast_description": "Force push a codeden/fix-checkout-flake",
  "notifications.test.button": "Probar",

  // Network access
  "network.kind.local": "Este equipo",
  "network.kind.lan": "Red local",
  "network.kind.vpn": "VPN",
  "network.device.unknown": "Dispositivo",
  "network.addresses.copied": "Dirección copiada",
  "network.addresses.copy_title": "Copiar dirección",
  "network.addresses.local_only": "Solo funciona en este equipo.",
  "network.addresses.qr_label": "Código QR para {url}",
  "network.devices.this_device": "Este dispositivo",
  "network.devices.unknown_address": "Dirección desconocida",
  "network.devices.reported_by_proxy": " (informado por proxy)",
  "network.devices.seen": "visto ",
  "network.devices.signed_in": " · conectado ",
  "network.devices.sign_out": "Cerrar sesión",
  "network.devices.sign_out_all": "Cerrar sesión en todos",
  "network.devices.empty": "Ningún dispositivo con sesión iniciada.",
  "network.devices.sign_out_error": "No se pudo cerrar la sesión",
  "network.toggle.on_toast": "Acceso a red activado",
  "network.toggle.off_toast": "Acceso a red desactivado",
  "network.toggle.error": "No se cambió el acceso a red",
  "network.section.title": "Acceso a red",
  "network.section.description":
    "Abre CodeDen desde tu móvil o tableta en la misma Wi-Fi, o desde cualquier lugar con tu propia VPN como Tailscale. Desactivado por defecto.",
  "network.unsupported":
    "Este servidor de CodeDen aún no ofrece acceso a red. Actualiza CodeDen para usarlo.",
  "network.remote_help": "Cambia esto en el equipo que ejecuta CodeDen.",
  "network.allow.label": "Permitir acceso a red",
  "network.allow.help_on":
    "Los dispositivos de tu red pueden abrir CodeDen tras iniciar sesión con la contraseña.",
  "network.allow.help_local": "CodeDen solo responde en este equipo (127.0.0.1).",
  "network.allow.help_no_password": "Primero define una contraseña abajo.",
  "network.loopback.label": "Escuchar solo en este equipo",
  "network.loopback.help":
    "Mantiene CodeDen en 127.0.0.1 con el acceso activado, para que un proxy en este equipo (Tailscale Serve) sea la única entrada.",
  "network.password.label": "Contraseña",
  "network.password.help_set":
    "Definida {when}. Móviles y tabletas inician sesión con ella una vez.",
  "network.password.help_unset":
    "Móviles y tabletas inician sesión con ella una vez. CodeDen guarda solo una copia cifrada.",
  "network.addresses.title": "Direcciones",
  "network.addresses.help_on":
    "Escanea el código con la cámara del móvil o escribe la dirección en su navegador.",
  "network.addresses.help_off": "Dónde responderá CodeDen cuando el acceso a red esté activado.",
  "network.addresses.no_network": "Este equipo no está en ninguna red ahora mismo.",
  "network.addresses.footnote":
    "Fuera de casa, usa tu propia VPN (Tailscale, WireGuard): su dirección aparece aquí y no necesita nada más. Son direcciones http simples, así que los móviles no permitirán notificaciones ni micrófono en ellas. Consejo: abre CodeDen en el móvil y usa Añadir a pantalla de inicio.",
  "network.trusted.title": "Orígenes de confianza",
  "network.trusted.description":
    "Direcciones HTTPS de un proxy inverso en este equipo, como Tailscale Serve. Los móviles reciben notificaciones y dictado allí.",
  "network.trusted.empty": "Ninguno. Añade uno con {command} en este equipo.",
  "network.devices.title": "Dispositivos con sesión iniciada",
  "network.devices.description":
    "Cada dispositivo mantiene la sesión 90 días, o hasta que cierres la sesión.",

  // Desktop app
  "desktop.section.title": "Aplicación",
  "desktop.section.description": "Cómo se comporta CodeDen como aplicación en este equipo.",
  "desktop.login.label": "Abrir al iniciar sesión",
  "desktop.login.help":
    "Inicia CodeDen en la bandeja al entrar, para que agentes y automatizaciones estén listos.",
  "desktop.login.unavailable": "No disponible para este tipo de instalación.",
  "desktop.tray.label": "Seguir en la bandeja",
  "desktop.tray.help":
    "Cerrar la ventana deja CodeDen en la bandeja (barra de menú en macOS). Sal desde su menú.",
  "desktop.keep_awake.label": "Mantener el equipo despierto",
  "desktop.keep_awake.help":
    "Evita la suspensión mientras se ejecuta un agente. La pantalla puede apagarse igualmente.",
  "desktop.native_browser.label": "Navegador nativo",
  "desktop.native_browser.help":
    "Muestra los navegadores de sesión como vistas reales en el panel: desplazamiento nativo, selección de texto y DevTools. Desactivado usa la vista transmitida. Aplica a navegadores abiertos a partir de ahora.",

  // About and settings navigation
  "about.section.title": "Acerca de",
  "about.description":
    "Un harness local-first para agentes de codificación. Código abierto bajo licencia MIT. Sin cuentas, sin telemetría.",
  "about.mock_mode": "Ejecutando con el servidor de simulación integrado.",
  "settingsNav.general": "General",
  "settingsNav.providers": "Proveedores",
  "settingsNav.autonomy": "Autonomía",
  "settingsNav.github": "GitHub",
  "settingsNav.voice": "Voz",
  "settingsNav.images": "Generación de imágenes",
  "settingsNav.utility": "Modelo de utilidad",
  "settingsNav.notifications": "Notificaciones",
  "settingsNav.network": "Acceso a red",
  "settingsNav.desktop": "Aplicación",
  "settingsNav.shortcuts": "Atajos de teclado",
  "settingsNav.about": "Acerca de",
  "settingsNav.page_title": "Configuración",
  "settingsNav.section_picker_aria": "Sección de configuración",
  "settingsNav.agent_configuration": "Configuración de agentes",
  "settingsNav.first_run_setup": "Configuración inicial",
};
