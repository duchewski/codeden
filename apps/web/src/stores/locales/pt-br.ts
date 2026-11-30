import type { TranslationData } from "../locale";

/** Portuguese (Brazilian) translations. */
export const ptBR: TranslationData = {
  // Settings section titles
  "settings.section.appearance": "Aparência",
  "settings.section.followups": "Sugestões de follow-up",
  "settings.section.agent_sessions": "Sessões de agente",
  "settings.section.background_work": "Trabalho em segundo plano",
  "settings.section.worktrees": "Árvores de trabalho",
  "settings.section.providers": "Provedores instalados",
  "settings.section.defaults_per_role": "Padrões por função",
  "settings.section.autonomy": "Permissões padrão",
  "settings.section.utility_model": "Modelo de utilidade",
  "settings.section.language": "Idioma",
  "settings.section.updates": "Atualizações",

  // Theme options
  "theme.dark": "Escuro",
  "theme.light": "Claro",
  "theme.system": "Sistema",
  "theme.help": "Escuro é o padrão; claro o espelha.",

  // General settings
  "followups.show_help":
    "Sugestões de próximos prompts aparecem como chips quando uma jogada completa.",
  "agent_sessions.help":
    "O que o CodeDen faz por conta própria para manter as sessões de agente ativas.",
  "worktrees.help":
    "Arquivar uma sessão remove sua árvore de trabalho, a menos que tenha mudanças não commitadas. Branches e checkpoints são mantidos, e uma árvore limpa é recriada quando você mensageia a sessão novamente.",
  "updates.help": "Como o CodeDen verifica e instala novas versões.",
  "language.help": "Escolha seu idioma preferido para a interface.",
  "language.title": "Idioma",
  "language.label": "Idioma da interface",
  "language.help_text": "Escolha seu idioma preferido para a interface.",
  "general.theme": "Tema",
  "general.show_followups": "Mostrar sugestões de follow-up",
  "general.send_on_click": "Enviar ao clicar",
  "general.send_on_click_help":
    "Desligado: um clique preenche o compositor para você editar primeiro.",
  "general.pr_feedback": "Repassar feedback de pull request",
  "general.retry_failures": "Tentar novamente após falhas passageiras",
  "general.automations": "Automações",
  "general.automations_help":
    "Interruptor geral. Cada automação continua desligada até você ativá-la.",
  "general.kill_switch": "Interruptor geral da fábrica",
  "general.kill_switch_on": "Ligado: nenhum loop de fábrica de projeto executa.",
  "general.kill_switch_off":
    "Interrompe todos os loops de fábrica e todas as sessões de agente de uma vez.",
  "general.clean_worktrees": "Limpar árvores de trabalho inativas",
  "general.clean_worktrees_help":
    "Ignora sessões com pull request aberto e árvores com mudanças não commitadas.",
  "general.inactive_for": "Inativo por",
  "general.inactive_help": "Dias sem atividade antes da limpeza.",
  "general.days": "dias",

  // Providers
  "providers.roles.orchestrator.label": "Orquestrador",
  "providers.roles.orchestrator.help": "Sua porta de entrada entre projetos.",
  "providers.roles.pm.label": "Gerentes de projeto",
  "providers.roles.pm.help": "Triagem, planejamento e acompanhamento por projeto.",
  "providers.roles.agent.label": "Sessões de agente",
  "providers.roles.agent.help": "Padrão para novas sessões de codificação.",
  "providers.installed.title": "Provedores instalados",
  "providers.installed.description":
    "Detectados nesta máquina e reutilizados com seus próprios logins.",
  "providers.installed.summary": "{models} modelos · {capabilities} capacidades",
  "providers.installed.ready": "Pronto",
  "providers.defaults.title": "Padrões por função",
  "providers.defaults.description":
    "Cada função pode usar qualquer provedor. Trocar o provedor do orquestrador ou dos gerentes de projeto inicia uma nova conversa para eles na próxima mensagem.",
  "providers.defaults.auto_placeholder": "Automático",
  "providers.defaults.auto_footer": "Automático: o primeiro provedor pronto e seu modelo padrão",
  "providers.auto_switch.label": "Trocar de provedor automaticamente ao atingir um limite",
  "providers.auto_switch.help":
    "Quando o provedor do orquestrador ou de um gerente de projeto atinge seu limite de uso, o CodeDen move-os para outro provedor pronto, reenvia sua mensagem e avisa no chat e na caixa de entrada. Eles voltam quando o limite é reiniciado. Desligado: a jogada falha e espera por você.",

  // Autonomy
  "autonomy.default_permissions.title": "Permissões padrão",
  "autonomy.default_permissions.description":
    "De Somente leitura a Total, mapeado para a aplicação nativa de cada provedor. Substitua por projeto, sessão e automação.",
  "autonomy.default_permissions.recommended": "recomendado",
  "autonomy.risky_actions.label": "Ações arriscadas",
  "autonomy.risky_actions.help":
    "Escritas fora da árvore de trabalho, force pushes, exclusão de branches, instalações globais, hosts de rede não listados e acesso a segredos sempre vão para sua caixa de entrada no modo Automático.",
  "autonomy.risky_actions.always_ask": "Sempre perguntar",

  // Utility model
  "utility.section.title": "Modelo de utilidade",
  "utility.section.description":
    "Um modelo pequeno e barato para tarefas secundárias. Executa por um provedor instalado, sem chave de API extra. Também escreve resumos de leitura em voz alta, escolhidos em Voz.",
  "utility.model.label": "Modelo",
  "utility.model.auto_placeholder": "Automático (menor disponível)",
  "utility.model.auto_footer": "Automático: o menor modelo disponível",
  "utility.jobs.followups.label": "Sugestões de follow-up",
  "utility.jobs.followups.help": "Quando o agente não sugeriu nenhuma por conta própria.",
  "utility.jobs.sessionTitles.label": "Títulos de sessão",
  "utility.jobs.sessionTitles.help": "Títulos curtos a partir da primeira mensagem.",
  "utility.jobs.noticeSummaries.label": "Resumos de avisos",
  "utility.jobs.noticeSummaries.help": "Resumos de uma linha nos avisos do gerente de projeto.",
  "utility.jobs.handoffSummaries.label": "Resumos de transferência",
  "utility.jobs.handoffSummaries.help":
    "O que uma sessão fez, no resumo de uma transferência. Desligado: sua última resposta.",

  // GitHub
  "github.section.title": "GitHub",
  "github.section.description":
    "Issues, pull requests, verificações e evidências usam o token da CLI do GitHub (`gh auth token`), lido em tempo de execução e nunca armazenado.",
  "github.connection.label": "Conexão",
  "github.connection.signed_in": "Conectado{login} via {source}.",
  "github.connection.source.keychain": "o cofre de senhas do sistema",
  "github.connection.source.cli": "a CLI do GitHub",
  "github.connection.checking": "Verificando…",
  "github.connection.connected": "Conectado",
  "github.connection.not_connected": "Não conectado",
  "github.connection.recheck": "Verificar novamente",
  "github.projects.no_remote": "Sem remoto no GitHub",
  "github.projects.issue_pr_flow": "Fluxo de issues e PRs",
  "github.projects.local_only": "Apenas local",

  // Voice
  "voice.test.sample_sentence":
    "A instabilidade do checkout foi corrigida e verificada com cinquenta execuções verdes.",
  "voice.test.error": "Não foi possível reproduzir a voz",
  "voice.dictation.title": "Ditado",
  "voice.dictation.description":
    "Fala para texto no compositor. Alterne com {shortcut} ou mantenha um atalho de push-to-talk.",
  "voice.dictation.engine.label": "Motor",
  "voice.dictation.engine.browser_available": "O motor do navegador funciona no Chrome e no Edge.",
  "voice.dictation.engine.browser_unavailable":
    "O reconhecimento de fala não está disponível aqui.",
  "voice.dictation.engine.use_local": "Usar local (Whisper)",
  "voice.dictation.engine.browser_unavailable_tail":
    ", que executa nesta máquina, ou um motor em nuvem.",
  "voice.dictation.engine.local_help":
    "Executa o Whisper nesta máquina pelo servidor do CodeDen; o áudio nunca sai dela.",
  "voice.dictation.engine.cloud_help":
    "Transcreve cada frase pelo servidor do CodeDen enquanto você pausa, para o texto aparecer enquanto fala.",
  "voice.dictation.engine.add_key": "Adicione a chave {provider} abaixo para usar este motor.",
  "voice.dictation.engine.option.browser": "Navegador",
  "voice.dictation.engine.option.browser_unavailable": "Navegador (indisponível)",
  "voice.dictation.engine.option.local": "Local (Whisper)",
  "voice.dictation.engine.option.elevenlabs": "ElevenLabs",
  "voice.dictation.engine.option.openai": "OpenAI",
  "voice.dictation.language.label": "Idioma",
  "voice.dictation.language.browser_help": "Deixe em automático para seguir o idioma do navegador.",
  "voice.dictation.language.help":
    "Automático detecta o idioma falado. Modelos Whisper somente em inglês sempre usam inglês.",
  "voice.dictation.language.auto": "Automático",
  "voice.dictation.push_to_talk.label": "Push-to-talk",
  "voice.dictation.push_to_talk.help":
    "Mantenha pressionado para ditar, solte para parar. Clique e pressione uma tecla com {mod} ou {alt} (ou uma tecla F).",
  "voice.dictation.openai_key.label": "Chave de API da OpenAI",
  "voice.dictation.openai_key.help":
    "Compartilhada com o OpenAI Images. Armazenada no cofre de senhas do sistema.",
  "voice.dictation.openai_key.field_label": "Chave OpenAI",
  "voice.read_aloud.title": "Leitura em voz alta",
  "voice.read_aloud.description":
    "Fala a mensagem final de um agente quando qualquer sessão termina uma jogada, sem código nem markdown.",
  "voice.read_aloud.enabled.label": "Ler mensagens finais em voz alta",
  "voice.read_aloud.enabled.help":
    "As mensagens tocam uma após a outra; desligar interrompe a atual. Silencie sessões individuais na aba Detalhes.",
  "voice.read_aloud.content.label": "O que ler",
  "voice.read_aloud.content.summary_help":
    "Um resumo de uma ou duas frases do modelo de utilidade: o que foi feito e se precisa de você.",
  "voice.read_aloud.content.full_help":
    "A mensagem final inteira, até {max} caracteres (cerca de cinco minutos).",
  "voice.read_aloud.content.option.summary": "Resumo",
  "voice.read_aloud.content.option.full": "Mensagem completa",
  "voice.read_aloud.announce.label": "Dizer quem está falando",
  "voice.read_aloud.announce.help":
    "Começa cada mensagem dizendo de quem é, como o gerente de projeto ou o título de uma sessão.",
  "voice.read_aloud.engine.label": "Motor",
  "voice.read_aloud.engine.option.browser": "Navegador (grátis)",
  "voice.read_aloud.engine.option.elevenlabs": "ElevenLabs",
  "voice.read_aloud.voice.label": "Voz",
  "voice.read_aloud.voice.add_key":
    "Adicione sua chave ElevenLabs abaixo para carregar suas vozes.",
  "voice.read_aloud.voice.default_cloud": "Voz padrão",
  "voice.read_aloud.voice.default_system": "Padrão do sistema",
  "voice.read_aloud.voice.test": "Testar",
  "voice.read_aloud.only_unfocused.label": "Apenas quando a aba não está em foco",
  "voice.read_aloud.elevenlabs_key.label": "Chave de API da ElevenLabs",
  "voice.read_aloud.elevenlabs_key.help":
    "Opcional, para vozes e ditado da ElevenLabs. Armazenada no cofre de senhas do sistema.",
  "voice.read_aloud.elevenlabs_key.field_label": "Chave ElevenLabs",

  // Image generation
  "images.section.title": "Geração de imagens",
  "images.section.description":
    "Todo agente recebe uma ferramenta generate_image, direcionada ao motor escolhido aqui.",
  "images.engines.active": "ativo",
  "images.engines.ready": "Pronto",
  "images.engines.unavailable": "Indisponível",
  "images.engines.checking": "Verificando motores…",
  "images.engine.label": "Motor",
  "images.engine.agents_use": "Os agentes usam {engine}.",
  "images.engine.no_engine": "Nenhum motor disponível, então a ferramenta fica oculta dos agentes.",
  "images.engine.auto_help":
    "Automático usa o Codex quando ele está conectado. Nenhum oculta a ferramenta dos agentes.",
  "images.engine.global_select_label": "Motor global de imagens",
  "images.default_size.label": "Tamanho padrão",
  "images.default_size.option.square": "Quadrado",
  "images.default_size.option.landscape": "Horizontal",
  "images.default_size.option.portrait": "Vertical",
  "images.quality.label": "Qualidade",
  "images.quality.option.auto": "Automático",
  "images.quality.option.low": "Baixa",
  "images.quality.option.medium": "Média",
  "images.quality.option.high": "Alta",
  "images.daily_cap.label": "Limite diário",
  "images.daily_cap.help": "Máximo de imagens por dia em todos os agentes. 0 desliga a geração.",
  "images.daily_cap.help_with_usage": "{total} geradas hoje · 0 desliga a geração.",
  "images.daily_cap.aria_label": "Limite diário de imagens",
  "images.gemini_key.label": "Chave de API do Gemini",
  "images.gemini_key.help":
    "Para modelos de imagem do Gemini. Armazenada no cofre de senhas do sistema.",
  "images.gemini_key.field_label": "Chave Gemini",
  "images.openai_key.label": "Chave de API da OpenAI",
  "images.openai_key.help": "Para o OpenAI Images (também usado no ditado da OpenAI).",
  "images.openai_key.field_label": "Chave OpenAI",
  "images.test.label": "Testar o motor ativo",
  "images.test.help": "Gera uma imagem pequena. Conta para o limite de hoje.",
  "images.override.title": "Substituição por projeto",
  "images.override.description":
    "Um projeto pode usar seu próprio motor e limite; campos não definidos seguem as configurações globais.",
  "images.override.project.label": "Projeto",
  "images.override.project.choose": "Escolha um projeto",
  "images.override.engine.label": "Motor deste projeto",
  "images.override.engine.select_label": "Motor de imagens do projeto",
  "images.override.daily_cap.label": "Limite diário do projeto",
  "images.override.daily_cap.help": "Limite efetivo: {cap} · {used} hoje",
  "images.override.daily_cap.placeholder": "global",
  "images.override.remove.label": "Remover a substituição",
  "images.override.remove.button": "Usar configurações globais",

  // Notifications
  "notifications.section.title": "Notificações",
  "notifications.section.description": "Como o CodeDen avisa que algo espera por você.",
  "notifications.toasts.label": "Notificações na interface",
  "notifications.toasts.help":
    "Avisos na interface para novos itens da caixa de entrada nas categorias abaixo. Vários juntos viram um só aviso.",
  "notifications.categories.label": "Avise-me sobre",
  "notifications.categories.help":
    "Para avisos na interface e notificações do sistema. Aprovações e perguntas sempre avisam; tudo ainda vai para a caixa de entrada.",
  "notifications.categories.needs_you.label": "Precisa de você",
  "notifications.categories.needs_you.help":
    "PRs que só uma pessoa pode mesclar, decisões da fábrica sinalizadas para você, conflitos, alertas de orçamento.",
  "notifications.categories.failure.label": "Falhas",
  "notifications.categories.failure.help":
    "Execuções falhas das suas sessões, loop de fábrica pausado, regressão, árvore de trabalho que não pôde ser removida.",
  "notifications.categories.factory.label": "Atividade da fábrica",
  "notifications.categories.factory.help":
    "O que a fábrica cuida sozinha: decisões, PRs que revisa e mescla, falhas de sessões, resumo diário.",
  "notifications.categories.automation.label": "Automações",
  "notifications.categories.automation.help": "Resultados de automações e decisões de triagem.",
  "notifications.sound.label": "Som quando um agente precisa de você",
  "notifications.sound.help":
    "Um toque curto quando chega uma aprovação ou pergunta, mesmo em segundo plano.",
  "notifications.sound.test": "Testar",
  "notifications.browser.label_system": "Notificações do sistema",
  "notifications.browser.label_browser": "Notificações do navegador",
  "notifications.browser.blocked": "Bloqueado nas configurações do navegador.",
  "notifications.browser.help_system": "Mostrado quando a janela do CodeDen não está em foco.",
  "notifications.browser.help_browser": "Mostrado quando a aba do CodeDen não está em foco.",
  "notifications.browser.allow": "Permitir",
  "notifications.test.label": "Enviar uma notificação de teste",
  "notifications.test.toast_title": "Aprovação necessária",
  "notifications.test.toast_description": "Force push para codeden/fix-checkout-flake",
  "notifications.test.button": "Testar",

  // Network access
  "network.kind.local": "Este computador",
  "network.kind.lan": "Rede local",
  "network.kind.vpn": "VPN",
  "network.device.unknown": "Dispositivo",
  "network.addresses.copied": "Endereço copiado",
  "network.addresses.copy_title": "Copiar endereço",
  "network.addresses.local_only": "Funciona apenas neste computador.",
  "network.addresses.qr_label": "Código QR para {url}",
  "network.devices.this_device": "Este dispositivo",
  "network.devices.unknown_address": "Endereço desconhecido",
  "network.devices.reported_by_proxy": " (informado por proxy)",
  "network.devices.seen": "visto ",
  "network.devices.signed_in": " · conectado ",
  "network.devices.sign_out": "Sair",
  "network.devices.sign_out_all": "Sair de todos",
  "network.devices.empty": "Nenhum dispositivo conectado.",
  "network.devices.sign_out_error": "Não foi possível sair",
  "network.toggle.on_toast": "Acesso à rede ligado",
  "network.toggle.off_toast": "Acesso à rede desligado",
  "network.toggle.error": "Acesso à rede não foi alterado",
  "network.section.title": "Acesso à rede",
  "network.section.description":
    "Abra o CodeDen pelo celular ou tablet na mesma Wi-Fi, ou de qualquer lugar pela sua própria VPN, como o Tailscale. Desligado por padrão.",
  "network.unsupported":
    "Este servidor do CodeDen ainda não oferece acesso à rede. Atualize o CodeDen para usá-lo.",
  "network.remote_help": "Altere isto no computador que executa o CodeDen.",
  "network.allow.label": "Permitir acesso à rede",
  "network.allow.help_on":
    "Dispositivos da sua rede podem abrir o CodeDen após entrar com a senha.",
  "network.allow.help_local": "O CodeDen responde apenas neste computador (127.0.0.1).",
  "network.allow.help_no_password": "Defina uma senha abaixo primeiro.",
  "network.loopback.label": "Escutar apenas neste computador",
  "network.loopback.help":
    "Mantém o CodeDen em 127.0.0.1 com o acesso ligado, para que um proxy neste computador (Tailscale Serve) seja a única entrada.",
  "network.password.label": "Senha",
  "network.password.help_set": "Definida {when}. Celulares e tablets entram com ela uma vez.",
  "network.password.help_unset":
    "Celulares e tablets entram com ela uma vez. O CodeDen guarda só uma cópia embaralhada.",
  "network.addresses.title": "Endereços",
  "network.addresses.help_on":
    "Escaneie o código com a câmera do celular ou digite o endereço no navegador.",
  "network.addresses.help_off": "Onde o CodeDen responderá quando o acesso à rede estiver ligado.",
  "network.addresses.no_network": "Este computador não está em uma rede no momento.",
  "network.addresses.footnote":
    "Fora de casa, use sua própria VPN (Tailscale, WireGuard): o endereço aparece aqui e não precisa de mais nada. São endereços http simples, então celulares não permitem notificações nem microfone neles. Dica: abra o CodeDen no celular e use Adicionar à tela inicial.",
  "network.trusted.title": "Origens confiáveis",
  "network.trusted.description":
    "Endereços HTTPS de um proxy reverso neste computador, como o Tailscale Serve. Celulares recebem notificações e ditado lá.",
  "network.trusted.empty": "Nenhuma. Adicione uma com {command} neste computador.",
  "network.devices.title": "Dispositivos conectados",
  "network.devices.description":
    "Cada dispositivo permanece conectado por 90 dias, ou até você desconectá-lo.",

  // Desktop app
  "desktop.section.title": "Aplicativo",
  "desktop.section.description": "Como o CodeDen se comporta como aplicativo neste computador.",
  "desktop.login.label": "Abrir no login",
  "desktop.login.help":
    "Inicia o CodeDen na bandeja quando você entra, para agentes e automações ficarem prontos.",
  "desktop.login.unavailable": "Não disponível para este tipo de instalação.",
  "desktop.tray.label": "Continuar na bandeja",
  "desktop.tray.help":
    "Fechar a janela deixa o CodeDen na bandeja (barra de menu no macOS). Saia pelo menu dele.",
  "desktop.keep_awake.label": "Manter o computador acordado",
  "desktop.keep_awake.help":
    "Evita a suspensão enquanto um agente executa. A tela ainda pode desligar.",
  "desktop.native_browser.label": "Navegador nativo",
  "desktop.native_browser.help":
    "Mostra os navegadores de sessão como visualizações reais no painel: rolagem nativa, seleção de texto e DevTools. Desligado usa a visualização transmitida. Vale para navegadores abertos a partir de agora.",

  // About and settings navigation
  "about.section.title": "Sobre",
  "about.description":
    "Um harness local-first para agentes de codificação. Código aberto sob a licença MIT. Sem contas, sem telemetria.",
  "about.mock_mode": "Executando com o servidor de simulação integrado.",
  "settingsNav.general": "Geral",
  "settingsNav.providers": "Provedores",
  "settingsNav.autonomy": "Autonomia",
  "settingsNav.github": "GitHub",
  "settingsNav.voice": "Voz",
  "settingsNav.images": "Geração de imagens",
  "settingsNav.utility": "Modelo de utilidade",
  "settingsNav.notifications": "Notificações",
  "settingsNav.network": "Acesso à rede",
  "settingsNav.desktop": "Aplicativo",
  "settingsNav.shortcuts": "Atalhos de teclado",
  "settingsNav.about": "Sobre",
  "settingsNav.page_title": "Configurações",
  "settingsNav.section_picker_aria": "Seção de configurações",
  "settingsNav.agent_configuration": "Configuração de agentes",
  "settingsNav.first_run_setup": "Configuração inicial",
};
