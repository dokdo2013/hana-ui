// Hana UI brand icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
@file:Suppress("unused")

package com.dokdo2013.hana.ui.icons.brand

import androidx.annotation.DrawableRes

enum class HBrandCategory(val rawValue: String, val labelKo: String) {
    Ai("ai", "AI"),
    Dev("dev", "개발"),
    Cloud("cloud", "클라우드·인프라"),
    Messenger("messenger", "메신저·SNS"),
    Work("work", "업무·생산성"),
    Media("media", "미디어·정보"),
    Korea("korea", "한국 서비스"),
    Payment("payment", "결제·금융"),
    Travel("travel", "여행·교통"),
    Home("home", "집·기기"),
    Company("company", "회사·플랫폼"),
    Browser("browser", "브라우저"),
    Streaming("streaming", "방송·스트리밍"),
    Naver("naver", "네이버"),
    Connect("connect", "연결·규격"),
    Security("security", "보안·인증"),
    Shopping("shopping", "쇼핑·커머스"),
    Community("community", "커뮤니티"),
}

enum class HBrandIconName(
    val rawValue: String,
    val title: String,
    val category: HBrandCategory,
    val hex: String?,
    @DrawableRes val monoRes: Int,
    @DrawableRes val colorRes: Int?,
) {
    Openai("openai", "OpenAI", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_openai, R.drawable.hana_brand_openai_color),
    Anthropic("anthropic", "Anthropic", HBrandCategory.Ai, "#191919", R.drawable.hana_brand_anthropic, R.drawable.hana_brand_anthropic_color),
    Claude("claude", "Claude", HBrandCategory.Ai, "#d97757", R.drawable.hana_brand_claude, R.drawable.hana_brand_claude_color),
    Google("google", "Google", HBrandCategory.Company, "#4285f4", R.drawable.hana_brand_google, R.drawable.hana_brand_google_color),
    Gemini("gemini", "Google Gemini", HBrandCategory.Ai, "#3186ff", R.drawable.hana_brand_gemini, R.drawable.hana_brand_gemini_color),
    Deepseek("deepseek", "DeepSeek", HBrandCategory.Ai, "#5786fe", R.drawable.hana_brand_deepseek, R.drawable.hana_brand_deepseek_color),
    Xai("xai", "xAI", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_xai, R.drawable.hana_brand_xai_color),
    Grok("grok", "Grok", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_grok, R.drawable.hana_brand_grok_color),
    Meta("meta", "Meta", HBrandCategory.Company, "#0467df", R.drawable.hana_brand_meta, R.drawable.hana_brand_meta_color),
    Mistral("mistral", "Mistral AI", HBrandCategory.Ai, "#fa520f", R.drawable.hana_brand_mistral, R.drawable.hana_brand_mistral_color),
    Perplexity("perplexity", "Perplexity", HBrandCategory.Ai, "#1fb8cd", R.drawable.hana_brand_perplexity, R.drawable.hana_brand_perplexity_color),
    Antigravity("antigravity", "Google Antigravity", HBrandCategory.Ai, "#3186ff", R.drawable.hana_brand_antigravity, null),
    Openrouter("openrouter", "OpenRouter", HBrandCategory.Ai, "#7624f4", R.drawable.hana_brand_openrouter, R.drawable.hana_brand_openrouter_color),
    Opencode("opencode", "OpenCode", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_opencode, R.drawable.hana_brand_opencode_color),
    Commandcode("commandcode", "Command Code", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_commandcode, R.drawable.hana_brand_commandcode_color),
    Kimi("kimi", "Kimi", HBrandCategory.Ai, "#1783ff", R.drawable.hana_brand_kimi, R.drawable.hana_brand_kimi_color),
    Moonshot("moonshot", "Moonshot AI", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_moonshot, R.drawable.hana_brand_moonshot_color),
    Zhipu("zhipu", "Zhipu AI", HBrandCategory.Ai, "#3859ff", R.drawable.hana_brand_zhipu, R.drawable.hana_brand_zhipu_color),
    Qwen("qwen", "Qwen", HBrandCategory.Ai, "#6950ef", R.drawable.hana_brand_qwen, R.drawable.hana_brand_qwen_color),
    Minimax("minimax", "MiniMax", HBrandCategory.Ai, "#e73562", R.drawable.hana_brand_minimax, R.drawable.hana_brand_minimax_color),
    Alibaba("alibaba", "Alibaba", HBrandCategory.Company, "#ff6003", R.drawable.hana_brand_alibaba, R.drawable.hana_brand_alibaba_color),
    Tencent("tencent", "Tencent", HBrandCategory.Company, "#0052d9", R.drawable.hana_brand_tencent, R.drawable.hana_brand_tencent_color),
    Stepfun("stepfun", "StepFun", HBrandCategory.Ai, "#0160ff", R.drawable.hana_brand_stepfun, R.drawable.hana_brand_stepfun_color),
    Meituan("meituan", "Meituan", HBrandCategory.Company, "#ffd100", R.drawable.hana_brand_meituan, R.drawable.hana_brand_meituan_color),
    Xiaomi("xiaomi", "Xiaomi", HBrandCategory.Home, "#ff6900", R.drawable.hana_brand_xiaomi, R.drawable.hana_brand_xiaomi_color),
    Nvidia("nvidia", "NVIDIA", HBrandCategory.Company, "#76b900", R.drawable.hana_brand_nvidia, R.drawable.hana_brand_nvidia_color),
    Huggingface("huggingface", "Hugging Face", HBrandCategory.Ai, "#ffd21e", R.drawable.hana_brand_huggingface, R.drawable.hana_brand_huggingface_color),
    Ollama("ollama", "Ollama", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_ollama, R.drawable.hana_brand_ollama_color),
    Cursor("cursor", "Cursor", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_cursor, R.drawable.hana_brand_cursor_color),
    GithubCopilot("github-copilot", "GitHub Copilot", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_github_copilot, R.drawable.hana_brand_github_copilot_color),
    Hana("hana", "Hana", HBrandCategory.Ai, "#e3a53d", R.drawable.hana_brand_hana, R.drawable.hana_brand_hana_color),
    Github("github", "GitHub", HBrandCategory.Dev, "#181717", R.drawable.hana_brand_github, R.drawable.hana_brand_github_color),
    Discord("discord", "Discord", HBrandCategory.Messenger, "#5865f2", R.drawable.hana_brand_discord, R.drawable.hana_brand_discord_color),
    Notion("notion", "Notion", HBrandCategory.Work, "#000000", R.drawable.hana_brand_notion, R.drawable.hana_brand_notion_color),
    Apple("apple", "Apple", HBrandCategory.Company, "#000000", R.drawable.hana_brand_apple, R.drawable.hana_brand_apple_color),
    Kakaotalk("kakaotalk", "KakaoTalk", HBrandCategory.Messenger, "#ffcd00", R.drawable.hana_brand_kakaotalk, R.drawable.hana_brand_kakaotalk_color),
    Naver("naver", "NAVER", HBrandCategory.Naver, "#03c75a", R.drawable.hana_brand_naver, R.drawable.hana_brand_naver_color),
    Gmail("gmail", "Gmail", HBrandCategory.Work, "#ea4335", R.drawable.hana_brand_gmail, R.drawable.hana_brand_gmail_color),
    GoogleCalendar("google-calendar", "Google Calendar", HBrandCategory.Work, "#4285f4", R.drawable.hana_brand_google_calendar, R.drawable.hana_brand_google_calendar_color),
    Youtube("youtube", "YouTube", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube, R.drawable.hana_brand_youtube_color),
    Telegram("telegram", "Telegram", HBrandCategory.Messenger, "#26a5e4", R.drawable.hana_brand_telegram, R.drawable.hana_brand_telegram_color),
    X("x", "X", HBrandCategory.Messenger, "#000000", R.drawable.hana_brand_x, R.drawable.hana_brand_x_color),
    Samsung("samsung", "Samsung", HBrandCategory.Home, "#1428a0", R.drawable.hana_brand_samsung, R.drawable.hana_brand_samsung_color),
    Cloudflare("cloudflare", "Cloudflare", HBrandCategory.Cloud, "#f38020", R.drawable.hana_brand_cloudflare, R.drawable.hana_brand_cloudflare_color),
    Tailscale("tailscale", "Tailscale", HBrandCategory.Cloud, "#242424", R.drawable.hana_brand_tailscale, R.drawable.hana_brand_tailscale_color),
    HomeAssistant("home-assistant", "Home Assistant", HBrandCategory.Home, "#18bcf2", R.drawable.hana_brand_home_assistant, R.drawable.hana_brand_home_assistant_color),
    OnePassword("1password", "1Password", HBrandCategory.Work, "#145fe4", R.drawable.hana_brand_1password, R.drawable.hana_brand_1password_color),
    Linear("linear", "Linear", HBrandCategory.Work, "#5e6ad2", R.drawable.hana_brand_linear, R.drawable.hana_brand_linear_color),
    Zai("zai", "Z.ai", HBrandCategory.Ai, "#2d2d2d", R.drawable.hana_brand_zai, R.drawable.hana_brand_zai_color),
    MetaAi("meta-ai", "Meta AI", HBrandCategory.Ai, "#9844ff", R.drawable.hana_brand_meta_ai, R.drawable.hana_brand_meta_ai_color),
    Codex("codex", "Codex", HBrandCategory.Ai, "#fff", R.drawable.hana_brand_codex, R.drawable.hana_brand_codex_color),
    ClaudeCode("claude-code", "Claude Code", HBrandCategory.Ai, "#d97757", R.drawable.hana_brand_claude_code, R.drawable.hana_brand_claude_code_color),
    Mcp("mcp", "Model Context Protocol", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_mcp, R.drawable.hana_brand_mcp_color),
    HermesAgent("hermes-agent", "Hermes Agent", HBrandCategory.Ai, null, R.drawable.hana_brand_hermes_agent, null),
    NousResearch("nous-research", "Nous Research", HBrandCategory.Ai, null, R.drawable.hana_brand_nous_research, null),
    Openclaw("openclaw", "OpenClaw", HBrandCategory.Ai, "#ff4d4d", R.drawable.hana_brand_openclaw, R.drawable.hana_brand_openclaw_color),
    Gemma("gemma", "Gemma", HBrandCategory.Ai, "#446eff", R.drawable.hana_brand_gemma, R.drawable.hana_brand_gemma_color),
    Deepmind("deepmind", "Google DeepMind", HBrandCategory.Ai, "#4285f4", R.drawable.hana_brand_deepmind, R.drawable.hana_brand_deepmind_color),
    Upstage("upstage", "Upstage", HBrandCategory.Ai, "#aebcfe", R.drawable.hana_brand_upstage, R.drawable.hana_brand_upstage_color),
    Elevenlabs("elevenlabs", "ElevenLabs", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_elevenlabs, R.drawable.hana_brand_elevenlabs_color),
    Fireworks("fireworks", "Fireworks AI", HBrandCategory.Ai, "#5019c5", R.drawable.hana_brand_fireworks, R.drawable.hana_brand_fireworks_color),
    Together("together", "Together AI", HBrandCategory.Ai, "#ef2cc1", R.drawable.hana_brand_together, R.drawable.hana_brand_together_color),
    Vllm("vllm", "vLLM", HBrandCategory.Ai, "#30a2ff", R.drawable.hana_brand_vllm, R.drawable.hana_brand_vllm_color),
    Langchain("langchain", "LangChain", HBrandCategory.Ai, "#7fc8ff", R.drawable.hana_brand_langchain, R.drawable.hana_brand_langchain_color),
    Lovable("lovable", "Lovable", HBrandCategory.Ai, "#fe7b02", R.drawable.hana_brand_lovable, null),
    Longcat("longcat", "LongCat", HBrandCategory.Ai, "#29e154", R.drawable.hana_brand_longcat, R.drawable.hana_brand_longcat_color),
    Cohere("cohere", "Cohere", HBrandCategory.Ai, "#39594d", R.drawable.hana_brand_cohere, R.drawable.hana_brand_cohere_color),
    Stability("stability", "Stability AI", HBrandCategory.Ai, "#e80000", R.drawable.hana_brand_stability, R.drawable.hana_brand_stability_color),
    Bedrock("bedrock", "Amazon Bedrock", HBrandCategory.Ai, "#6350fb", R.drawable.hana_brand_bedrock, R.drawable.hana_brand_bedrock_color),
    Pytorch("pytorch", "PyTorch", HBrandCategory.Ai, "#ee4c2c", R.drawable.hana_brand_pytorch, R.drawable.hana_brand_pytorch_color),
    Microsoft("microsoft", "Microsoft", HBrandCategory.Company, "#f25022", R.drawable.hana_brand_microsoft, R.drawable.hana_brand_microsoft_color),
    Bytedance("bytedance", "ByteDance", HBrandCategory.Company, "#3c8cff", R.drawable.hana_brand_bytedance, R.drawable.hana_brand_bytedance_color),
    Huawei("huawei", "Huawei", HBrandCategory.Company, "#ff0000", R.drawable.hana_brand_huawei, R.drawable.hana_brand_huawei_color),
    Hyundai("hyundai", "Hyundai", HBrandCategory.Company, "#002c5e", R.drawable.hana_brand_hyundai, R.drawable.hana_brand_hyundai_color),
    Twenty("twenty", "Twenty", HBrandCategory.Work, "#000000", R.drawable.hana_brand_twenty, R.drawable.hana_brand_twenty_color),
    Aws("aws", "AWS", HBrandCategory.Cloud, "#f90", R.drawable.hana_brand_aws, R.drawable.hana_brand_aws_color),
    Azure("azure", "Microsoft Azure", HBrandCategory.Cloud, "#0078d4", R.drawable.hana_brand_azure, R.drawable.hana_brand_azure_color),
    GoogleCloud("google-cloud", "Google Cloud", HBrandCategory.Cloud, "#4285f4", R.drawable.hana_brand_google_cloud, R.drawable.hana_brand_google_cloud_color),
    Vercel("vercel", "Vercel", HBrandCategory.Cloud, "#000000", R.drawable.hana_brand_vercel, R.drawable.hana_brand_vercel_color),
    CloudflarePages("cloudflare-pages", "Cloudflare Pages", HBrandCategory.Cloud, "#f38020", R.drawable.hana_brand_cloudflare_pages, R.drawable.hana_brand_cloudflare_pages_color),
    CloudflareWorkers("cloudflare-workers", "Cloudflare Workers", HBrandCategory.Cloud, "#f38020", R.drawable.hana_brand_cloudflare_workers, R.drawable.hana_brand_cloudflare_workers_color),
    Hetzner("hetzner", "Hetzner", HBrandCategory.Cloud, "#d50c2d", R.drawable.hana_brand_hetzner, R.drawable.hana_brand_hetzner_color),
    Proxmox("proxmox", "Proxmox", HBrandCategory.Cloud, "#e57000", R.drawable.hana_brand_proxmox, R.drawable.hana_brand_proxmox_color),
    Railway("railway", "Railway", HBrandCategory.Cloud, "#0b0d0e", R.drawable.hana_brand_railway, R.drawable.hana_brand_railway_color),
    Supabase("supabase", "Supabase", HBrandCategory.Cloud, "#3fcf8e", R.drawable.hana_brand_supabase, R.drawable.hana_brand_supabase_color),
    Firebase("firebase", "Firebase", HBrandCategory.Cloud, "#dd2c00", R.drawable.hana_brand_firebase, R.drawable.hana_brand_firebase_color),
    Docker("docker", "Docker", HBrandCategory.Cloud, "#6172ff", R.drawable.hana_brand_docker, R.drawable.hana_brand_docker_color),
    Kubernetes("kubernetes", "Kubernetes", HBrandCategory.Cloud, "#326ce5", R.drawable.hana_brand_kubernetes, R.drawable.hana_brand_kubernetes_color),
    Terraform("terraform", "Terraform", HBrandCategory.Cloud, "#844fba", R.drawable.hana_brand_terraform, R.drawable.hana_brand_terraform_color),
    Opentofu("opentofu", "OpenTofu", HBrandCategory.Cloud, "#ffda18", R.drawable.hana_brand_opentofu, R.drawable.hana_brand_opentofu_color),
    Nginx("nginx", "NGINX", HBrandCategory.Cloud, "#009639", R.drawable.hana_brand_nginx, R.drawable.hana_brand_nginx_color),
    Wireguard("wireguard", "WireGuard", HBrandCategory.Cloud, "#88171a", R.drawable.hana_brand_wireguard, R.drawable.hana_brand_wireguard_color),
    Grafana("grafana", "Grafana", HBrandCategory.Cloud, "#f46800", R.drawable.hana_brand_grafana, R.drawable.hana_brand_grafana_color),
    Sentry("sentry", "Sentry", HBrandCategory.Cloud, "#362d59", R.drawable.hana_brand_sentry, R.drawable.hana_brand_sentry_color),
    Ubuntu("ubuntu", "Ubuntu", HBrandCategory.Cloud, "#e95420", R.drawable.hana_brand_ubuntu, R.drawable.hana_brand_ubuntu_color),
    Debian("debian", "Debian", HBrandCategory.Cloud, "#a81d33", R.drawable.hana_brand_debian, R.drawable.hana_brand_debian_color),
    Linux("linux", "Linux", HBrandCategory.Cloud, "#fcc624", R.drawable.hana_brand_linux, R.drawable.hana_brand_linux_color),
    Git("git", "Git", HBrandCategory.Dev, "#f03c2e", R.drawable.hana_brand_git, R.drawable.hana_brand_git_color),
    GithubActions("github-actions", "GitHub Actions", HBrandCategory.Dev, "#2088ff", R.drawable.hana_brand_github_actions, R.drawable.hana_brand_github_actions_color),
    Gitlab("gitlab", "GitLab", HBrandCategory.Dev, "#fc6d26", R.drawable.hana_brand_gitlab, R.drawable.hana_brand_gitlab_color),
    Gitea("gitea", "Gitea", HBrandCategory.Dev, "#609926", R.drawable.hana_brand_gitea, R.drawable.hana_brand_gitea_color),
    Npm("npm", "npm", HBrandCategory.Dev, "#cb3837", R.drawable.hana_brand_npm, R.drawable.hana_brand_npm_color),
    Pnpm("pnpm", "pnpm", HBrandCategory.Dev, "#f69220", R.drawable.hana_brand_pnpm, R.drawable.hana_brand_pnpm_color),
    Nodejs("nodejs", "Node.js", HBrandCategory.Dev, "#5fa04e", R.drawable.hana_brand_nodejs, R.drawable.hana_brand_nodejs_color),
    Bun("bun", "Bun", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_bun, R.drawable.hana_brand_bun_color),
    Typescript("typescript", "TypeScript", HBrandCategory.Dev, "#3178c6", R.drawable.hana_brand_typescript, R.drawable.hana_brand_typescript_color),
    Javascript("javascript", "JavaScript", HBrandCategory.Dev, "#f7df1e", R.drawable.hana_brand_javascript, R.drawable.hana_brand_javascript_color),
    Python("python", "Python", HBrandCategory.Dev, "#3776ab", R.drawable.hana_brand_python, R.drawable.hana_brand_python_color),
    Rust("rust", "Rust", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_rust, R.drawable.hana_brand_rust_color),
    Kotlin("kotlin", "Kotlin", HBrandCategory.Dev, "#7f52ff", R.drawable.hana_brand_kotlin, R.drawable.hana_brand_kotlin_color),
    Swift("swift", "Swift", HBrandCategory.Dev, "#f05138", R.drawable.hana_brand_swift, R.drawable.hana_brand_swift_color),
    React("react", "React", HBrandCategory.Dev, "#61dafb", R.drawable.hana_brand_react, R.drawable.hana_brand_react_color),
    Nextjs("nextjs", "Next.js", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_nextjs, R.drawable.hana_brand_nextjs_color),
    Vite("vite", "Vite", HBrandCategory.Dev, "#9135ff", R.drawable.hana_brand_vite, R.drawable.hana_brand_vite_color),
    Vitest("vitest", "Vitest", HBrandCategory.Dev, "#00ff74", R.drawable.hana_brand_vitest, R.drawable.hana_brand_vitest_color),
    Storybook("storybook", "Storybook", HBrandCategory.Dev, "#ff4785", R.drawable.hana_brand_storybook, R.drawable.hana_brand_storybook_color),
    Eslint("eslint", "ESLint", HBrandCategory.Dev, "#4b32c3", R.drawable.hana_brand_eslint, R.drawable.hana_brand_eslint_color),
    Fastapi("fastapi", "FastAPI", HBrandCategory.Dev, "#009688", R.drawable.hana_brand_fastapi, R.drawable.hana_brand_fastapi_color),
    Sqlite("sqlite", "SQLite", HBrandCategory.Dev, "#003b57", R.drawable.hana_brand_sqlite, R.drawable.hana_brand_sqlite_color),
    Postgresql("postgresql", "PostgreSQL", HBrandCategory.Dev, "#4169e1", R.drawable.hana_brand_postgresql, R.drawable.hana_brand_postgresql_color),
    Redis("redis", "Redis", HBrandCategory.Dev, "#ff4438", R.drawable.hana_brand_redis, R.drawable.hana_brand_redis_color),
    Clickhouse("clickhouse", "ClickHouse", HBrandCategory.Dev, "#ffcc01", R.drawable.hana_brand_clickhouse, R.drawable.hana_brand_clickhouse_color),
    Android("android", "Android", HBrandCategory.Dev, "#3ddc84", R.drawable.hana_brand_android, R.drawable.hana_brand_android_color),
    Gradle("gradle", "Gradle", HBrandCategory.Dev, "#02303a", R.drawable.hana_brand_gradle, R.drawable.hana_brand_gradle_color),
    Xcode("xcode", "Xcode", HBrandCategory.Dev, "#147efb", R.drawable.hana_brand_xcode, R.drawable.hana_brand_xcode_color),
    Fastlane("fastlane", "fastlane", HBrandCategory.Dev, "#00f200", R.drawable.hana_brand_fastlane, R.drawable.hana_brand_fastlane_color),
    Homebrew("homebrew", "Homebrew", HBrandCategory.Dev, "#fbb040", R.drawable.hana_brand_homebrew, R.drawable.hana_brand_homebrew_color),
    Ffmpeg("ffmpeg", "FFmpeg", HBrandCategory.Dev, "#007808", R.drawable.hana_brand_ffmpeg, R.drawable.hana_brand_ffmpeg_color),
    Curl("curl", "curl", HBrandCategory.Dev, "#073551", R.drawable.hana_brand_curl, R.drawable.hana_brand_curl_color),
    Markdown("markdown", "Markdown", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_markdown, R.drawable.hana_brand_markdown_color),
    Jetbrains("jetbrains", "JetBrains", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_jetbrains, R.drawable.hana_brand_jetbrains_color),
    Figma("figma", "Figma", HBrandCategory.Dev, "#f24e1e", R.drawable.hana_brand_figma, R.drawable.hana_brand_figma_color),
    Blender("blender", "Blender", HBrandCategory.Dev, "#e87d0d", R.drawable.hana_brand_blender, R.drawable.hana_brand_blender_color),
    Jira("jira", "Jira", HBrandCategory.Work, "#0052cc", R.drawable.hana_brand_jira, R.drawable.hana_brand_jira_color),
    Atlassian("atlassian", "Atlassian", HBrandCategory.Work, "#0052cc", R.drawable.hana_brand_atlassian, R.drawable.hana_brand_atlassian_color),
    Trello("trello", "Trello", HBrandCategory.Work, "#0052cc", R.drawable.hana_brand_trello, R.drawable.hana_brand_trello_color),
    Obsidian("obsidian", "Obsidian", HBrandCategory.Work, "#7c3aed", R.drawable.hana_brand_obsidian, R.drawable.hana_brand_obsidian_color),
    GoogleDrive("google-drive", "Google Drive", HBrandCategory.Work, "#4285f4", R.drawable.hana_brand_google_drive, R.drawable.hana_brand_google_drive_color),
    Icloud("icloud", "iCloud", HBrandCategory.Work, "#3693f3", R.drawable.hana_brand_icloud, R.drawable.hana_brand_icloud_color),
    Wikipedia("wikipedia", "Wikipedia", HBrandCategory.Media, "#000000", R.drawable.hana_brand_wikipedia, R.drawable.hana_brand_wikipedia_color),
    NamuWiki("namu-wiki", "Namu Wiki", HBrandCategory.Media, "#008275", R.drawable.hana_brand_namu_wiki, R.drawable.hana_brand_namu_wiki_color),
    Arxiv("arxiv", "arXiv", HBrandCategory.Media, "#b31b1b", R.drawable.hana_brand_arxiv, R.drawable.hana_brand_arxiv_color),
    SemanticScholar("semantic-scholar", "Semantic Scholar", HBrandCategory.Media, "#1857b6", R.drawable.hana_brand_semantic_scholar, R.drawable.hana_brand_semantic_scholar_color),
    Openstreetmap("openstreetmap", "OpenStreetMap", HBrandCategory.Media, "#7ebc6f", R.drawable.hana_brand_openstreetmap, R.drawable.hana_brand_openstreetmap_color),
    Esri("esri", "Esri", HBrandCategory.Media, "#000000", R.drawable.hana_brand_esri, R.drawable.hana_brand_esri_color),
    Tomtom("tomtom", "TomTom", HBrandCategory.Media, "#df1b12", R.drawable.hana_brand_tomtom, R.drawable.hana_brand_tomtom_color),
    GoogleMaps("google-maps", "Google Maps", HBrandCategory.Media, "#4285f4", R.drawable.hana_brand_google_maps, R.drawable.hana_brand_google_maps_color),
    GoogleChrome("google-chrome", "Google Chrome", HBrandCategory.Media, "#4285f4", R.drawable.hana_brand_google_chrome, R.drawable.hana_brand_google_chrome_color),
    Safari("safari", "Safari", HBrandCategory.Media, "#006cff", R.drawable.hana_brand_safari, R.drawable.hana_brand_safari_color),
    GooglePlay("google-play", "Google Play", HBrandCategory.Media, "#414141", R.drawable.hana_brand_google_play, R.drawable.hana_brand_google_play_color),
    AppStore("app-store", "App Store", HBrandCategory.Media, "#0d96f6", R.drawable.hana_brand_app_store, R.drawable.hana_brand_app_store_color),
    Spotify("spotify", "Spotify", HBrandCategory.Media, "#1ed760", R.drawable.hana_brand_spotify, R.drawable.hana_brand_spotify_color),
    Twitch("twitch", "Twitch", HBrandCategory.Media, "#9146ff", R.drawable.hana_brand_twitch, R.drawable.hana_brand_twitch_color),
    Tistory("tistory", "Tistory", HBrandCategory.Korea, "#000000", R.drawable.hana_brand_tistory, R.drawable.hana_brand_tistory_color),
    Velog("velog", "velog", HBrandCategory.Korea, "#20c997", R.drawable.hana_brand_velog, R.drawable.hana_brand_velog_color),
    Instagram("instagram", "Instagram", HBrandCategory.Messenger, "#ff0069", R.drawable.hana_brand_instagram, R.drawable.hana_brand_instagram_color),
    Facebook("facebook", "Facebook", HBrandCategory.Messenger, "#0866ff", R.drawable.hana_brand_facebook, R.drawable.hana_brand_facebook_color),
    Whatsapp("whatsapp", "WhatsApp", HBrandCategory.Messenger, "#25d366", R.drawable.hana_brand_whatsapp, R.drawable.hana_brand_whatsapp_color),
    Wechat("wechat", "WeChat", HBrandCategory.Messenger, "#07c160", R.drawable.hana_brand_wechat, R.drawable.hana_brand_wechat_color),
    Reddit("reddit", "Reddit", HBrandCategory.Messenger, "#ff4500", R.drawable.hana_brand_reddit, R.drawable.hana_brand_reddit_color),
    Bluesky("bluesky", "Bluesky", HBrandCategory.Messenger, "#1185fe", R.drawable.hana_brand_bluesky, R.drawable.hana_brand_bluesky_color),
    Mastodon("mastodon", "Mastodon", HBrandCategory.Messenger, "#6364ff", R.drawable.hana_brand_mastodon, R.drawable.hana_brand_mastodon_color),
    Stripe("stripe", "Stripe", HBrandCategory.Payment, "#635bff", R.drawable.hana_brand_stripe, R.drawable.hana_brand_stripe_color),
    Paypal("paypal", "PayPal", HBrandCategory.Payment, "#002991", R.drawable.hana_brand_paypal, R.drawable.hana_brand_paypal_color),
    Mastercard("mastercard", "Mastercard", HBrandCategory.Payment, "#eb001b", R.drawable.hana_brand_mastercard, R.drawable.hana_brand_mastercard_color),
    ApplePay("apple-pay", "Apple Pay", HBrandCategory.Payment, "#000000", R.drawable.hana_brand_apple_pay, R.drawable.hana_brand_apple_pay_color),
    Alipay("alipay", "Alipay", HBrandCategory.Payment, "#1677ff", R.drawable.hana_brand_alipay, R.drawable.hana_brand_alipay_color),
    Wise("wise", "Wise", HBrandCategory.Payment, "#9fe870", R.drawable.hana_brand_wise, R.drawable.hana_brand_wise_color),
    Booking("booking", "Booking.com", HBrandCategory.Travel, "#003a9a", R.drawable.hana_brand_booking, R.drawable.hana_brand_booking_color),
    Airbnb("airbnb", "Airbnb", HBrandCategory.Travel, "#ff5a5f", R.drawable.hana_brand_airbnb, R.drawable.hana_brand_airbnb_color),
    Lufthansa("lufthansa", "Lufthansa", HBrandCategory.Travel, "#05164d", R.drawable.hana_brand_lufthansa, R.drawable.hana_brand_lufthansa_color),
    Emirates("emirates", "Emirates", HBrandCategory.Travel, "#d71921", R.drawable.hana_brand_emirates, R.drawable.hana_brand_emirates_color),
    SingaporeAirlines("singapore-airlines", "Singapore Airlines", HBrandCategory.Travel, "#f99f1c", R.drawable.hana_brand_singapore_airlines, R.drawable.hana_brand_singapore_airlines_color),
    TurkishAirlines("turkish-airlines", "Turkish Airlines", HBrandCategory.Travel, "#c70a0c", R.drawable.hana_brand_turkish_airlines, R.drawable.hana_brand_turkish_airlines_color),
    Mta("mta", "MTA", HBrandCategory.Travel, "#0039a6", R.drawable.hana_brand_mta, R.drawable.hana_brand_mta_color),
    TransportForLondon("transport-for-london", "Transport for London", HBrandCategory.Travel, "#113b92", R.drawable.hana_brand_transport_for_london, R.drawable.hana_brand_transport_for_london_color),
    Dianping("dianping", "Dianping", HBrandCategory.Travel, "#ff6633", R.drawable.hana_brand_dianping, R.drawable.hana_brand_dianping_color),
    Smartthings("smartthings", "SmartThings", HBrandCategory.Home, "#15bfff", R.drawable.hana_brand_smartthings, R.drawable.hana_brand_smartthings_color),
    GoogleHome("google-home", "Google Home", HBrandCategory.Home, "#4285f4", R.drawable.hana_brand_google_home, R.drawable.hana_brand_google_home_color),
    Esphome("esphome", "ESPHome", HBrandCategory.Home, "#18bcf2", R.drawable.hana_brand_esphome, R.drawable.hana_brand_esphome_color),
    Zigbee("zigbee", "Zigbee", HBrandCategory.Home, "#eb0443", R.drawable.hana_brand_zigbee, R.drawable.hana_brand_zigbee_color),
    Mqtt("mqtt", "MQTT", HBrandCategory.Home, "#660066", R.drawable.hana_brand_mqtt, R.drawable.hana_brand_mqtt_color),
    RaspberryPi("raspberry-pi", "Raspberry Pi", HBrandCategory.Home, "#a22846", R.drawable.hana_brand_raspberry_pi, R.drawable.hana_brand_raspberry_pi_color),
    Ubiquiti("ubiquiti", "Ubiquiti", HBrandCategory.Home, "#0559c9", R.drawable.hana_brand_ubiquiti, R.drawable.hana_brand_ubiquiti_color),
    Opengateway("opengateway", "OpenGateway", HBrandCategory.Ai, "#5aa8f5", R.drawable.hana_brand_opengateway, R.drawable.hana_brand_opengateway_color),
    Opendesign("opendesign", "OpenDesign", HBrandCategory.Ai, "#202020", R.drawable.hana_brand_opendesign, R.drawable.hana_brand_opendesign_color),
    Kt("kt", "KT", HBrandCategory.Korea, "#ff0000", R.drawable.hana_brand_kt, R.drawable.hana_brand_kt_color),
    EgoLite("ego-lite", "ego lite", HBrandCategory.Browser, "#000000", R.drawable.hana_brand_ego_lite, R.drawable.hana_brand_ego_lite_color),
    Aside("aside", "Aside", HBrandCategory.Browser, "#001228", R.drawable.hana_brand_aside, R.drawable.hana_brand_aside_color),
    Firefox("firefox", "Firefox", HBrandCategory.Browser, "#ff7139", R.drawable.hana_brand_firefox, R.drawable.hana_brand_firefox_color),
    MicrosoftEdge("microsoft-edge", "Microsoft Edge", HBrandCategory.Browser, "#0c59a4", R.drawable.hana_brand_microsoft_edge, null),
    Opera("opera", "Opera", HBrandCategory.Browser, "#ff1b2d", R.drawable.hana_brand_opera, R.drawable.hana_brand_opera_color),
    OperaGx("opera-gx", "Opera GX", HBrandCategory.Browser, "#ee2950", R.drawable.hana_brand_opera_gx, R.drawable.hana_brand_opera_gx_color),
    Brave("brave", "Brave", HBrandCategory.Browser, "#fb542b", R.drawable.hana_brand_brave, R.drawable.hana_brand_brave_color),
    Arc("arc", "Arc", HBrandCategory.Browser, "#fcbfbd", R.drawable.hana_brand_arc, R.drawable.hana_brand_arc_color),
    Dia("dia", "Dia", HBrandCategory.Browser, "#000000", R.drawable.hana_brand_dia, R.drawable.hana_brand_dia_color),
    Vivaldi("vivaldi", "Vivaldi", HBrandCategory.Browser, "#ef3939", R.drawable.hana_brand_vivaldi, R.drawable.hana_brand_vivaldi_color),
    TorBrowser("tor-browser", "Tor Browser", HBrandCategory.Browser, "#7d4698", R.drawable.hana_brand_tor_browser, R.drawable.hana_brand_tor_browser_color),
    Duckduckgo("duckduckgo", "DuckDuckGo", HBrandCategory.Browser, "#de5833", R.drawable.hana_brand_duckduckgo, R.drawable.hana_brand_duckduckgo_color),
    ZenBrowser("zen-browser", "Zen Browser", HBrandCategory.Browser, "#f76f53", R.drawable.hana_brand_zen_browser, R.drawable.hana_brand_zen_browser_color),
    Librewolf("librewolf", "LibreWolf", HBrandCategory.Browser, "#00acff", R.drawable.hana_brand_librewolf, R.drawable.hana_brand_librewolf_color),
    Floorp("floorp", "Floorp", HBrandCategory.Browser, "#5309e8", R.drawable.hana_brand_floorp, R.drawable.hana_brand_floorp_color),
    Mullvad("mullvad", "Mullvad", HBrandCategory.Browser, "#294d73", R.drawable.hana_brand_mullvad, R.drawable.hana_brand_mullvad_color),
    Chromium("chromium", "Chromium", HBrandCategory.Browser, "#4285f4", R.drawable.hana_brand_chromium, null),
    SamsungInternet("samsung-internet", "Samsung Internet", HBrandCategory.Browser, "#7882ff", R.drawable.hana_brand_samsung_internet, R.drawable.hana_brand_samsung_internet_color),
    Ladybird("ladybird", "Ladybird", HBrandCategory.Browser, "#000000", R.drawable.hana_brand_ladybird, R.drawable.hana_brand_ladybird_color),
    Yandex("yandex", "Yandex", HBrandCategory.Browser, "#fc3f1d", R.drawable.hana_brand_yandex, R.drawable.hana_brand_yandex_color),
    InternetExplorer("internet-explorer", "Internet Explorer", HBrandCategory.Browser, "#1ebbee", R.drawable.hana_brand_internet_explorer, R.drawable.hana_brand_internet_explorer_color),
    Orion("orion", "Orion", HBrandCategory.Browser, "#8b5cf6", R.drawable.hana_brand_orion, null),
    Kagi("kagi", "Kagi", HBrandCategory.Media, "#ffb319", R.drawable.hana_brand_kagi, R.drawable.hana_brand_kagi_color),
    Ecosia("ecosia", "Ecosia", HBrandCategory.Media, "#008009", R.drawable.hana_brand_ecosia, R.drawable.hana_brand_ecosia_color),
    Startpage("startpage", "Startpage", HBrandCategory.Media, "#6563ff", R.drawable.hana_brand_startpage, R.drawable.hana_brand_startpage_color),
    Bluetooth("bluetooth", "Bluetooth", HBrandCategory.Connect, "#0082fc", R.drawable.hana_brand_bluetooth, R.drawable.hana_brand_bluetooth_color),
    Wifi("wifi", "Wi-Fi", HBrandCategory.Connect, "#231f20", R.drawable.hana_brand_wifi, R.drawable.hana_brand_wifi_color),
    Nfc("nfc", "NFC", HBrandCategory.Connect, "#002e5f", R.drawable.hana_brand_nfc, R.drawable.hana_brand_nfc_color),
    Qi("qi", "Qi", HBrandCategory.Connect, "#000000", R.drawable.hana_brand_qi, R.drawable.hana_brand_qi_color),
    Airplay("airplay", "AirPlay", HBrandCategory.Connect, "#000000", R.drawable.hana_brand_airplay, R.drawable.hana_brand_airplay_color),
    AirplayAudio("airplay-audio", "AirPlay Audio", HBrandCategory.Connect, "#000000", R.drawable.hana_brand_airplay_audio, R.drawable.hana_brand_airplay_audio_color),
    GoogleCast("google-cast", "Google Cast", HBrandCategory.Connect, "#4285f4", R.drawable.hana_brand_google_cast, R.drawable.hana_brand_google_cast_color),
    Dlna("dlna", "DLNA", HBrandCategory.Connect, "#48a842", R.drawable.hana_brand_dlna, R.drawable.hana_brand_dlna_color),
    Matter("matter", "Matter", HBrandCategory.Connect, "#000000", R.drawable.hana_brand_matter, R.drawable.hana_brand_matter_color),
    ZWave("z-wave", "Z-Wave", HBrandCategory.Connect, "#00396f", R.drawable.hana_brand_z_wave, R.drawable.hana_brand_z_wave_color),
    Hdmi("hdmi", "HDMI", HBrandCategory.Connect, "#000000", R.drawable.hana_brand_hdmi, R.drawable.hana_brand_hdmi_color),
    Homekit("homekit", "Apple Home", HBrandCategory.Home, "#fa9012", R.drawable.hana_brand_homekit, R.drawable.hana_brand_homekit_color),
    Alexa("alexa", "Amazon Alexa", HBrandCategory.Home, "#00caff", R.drawable.hana_brand_alexa, null),
    PhilipsHue("philips-hue", "Philips Hue", HBrandCategory.Home, "#0065d3", R.drawable.hana_brand_philips_hue, R.drawable.hana_brand_philips_hue_color),
    Ikea("ikea", "IKEA", HBrandCategory.Company, "#0058a3", R.drawable.hana_brand_ikea, R.drawable.hana_brand_ikea_color),
    Ifttt("ifttt", "IFTTT", HBrandCategory.Home, "#000000", R.drawable.hana_brand_ifttt, R.drawable.hana_brand_ifttt_color),
    Homebridge("homebridge", "Homebridge", HBrandCategory.Home, "#491f59", R.drawable.hana_brand_homebridge, R.drawable.hana_brand_homebridge_color),
    Tasmota("tasmota", "Tasmota", HBrandCategory.Home, "#1fa3ec", R.drawable.hana_brand_tasmota, R.drawable.hana_brand_tasmota_color),
    Shelly("shelly", "Shelly", HBrandCategory.Home, "#4495d1", R.drawable.hana_brand_shelly, R.drawable.hana_brand_shelly_color),
    Openhab("openhab", "openHAB", HBrandCategory.Home, "#e64a19", R.drawable.hana_brand_openhab, R.drawable.hana_brand_openhab_color),
    Sonos("sonos", "Sonos", HBrandCategory.Home, "#000000", R.drawable.hana_brand_sonos, R.drawable.hana_brand_sonos_color),
    Threads("threads", "Threads", HBrandCategory.Messenger, "#000000", R.drawable.hana_brand_threads, R.drawable.hana_brand_threads_color),
    Soop("soop", "SOOP (숲)", HBrandCategory.Streaming, "#00ebff", R.drawable.hana_brand_soop, R.drawable.hana_brand_soop_color),
    Cime("cime", "CIME (씨미)", HBrandCategory.Streaming, "#000000", R.drawable.hana_brand_cime, R.drawable.hana_brand_cime_color),
    Popcon("popcon", "Popcon TV (팝콘TV)", HBrandCategory.Streaming, "#ffe500", R.drawable.hana_brand_popcon, R.drawable.hana_brand_popcon_color),
    Pandalive("pandalive", "PandaLive (판다라이브)", HBrandCategory.Streaming, "#d46477", R.drawable.hana_brand_pandalive, R.drawable.hana_brand_pandalive_color),
    Flextv("flextv", "FlexTV (플렉스TV)", HBrandCategory.Streaming, "#dc0039", R.drawable.hana_brand_flextv, R.drawable.hana_brand_flextv_color),
    Grip("grip", "GRIP (그립)", HBrandCategory.Streaming, "#fe0089", R.drawable.hana_brand_grip, R.drawable.hana_brand_grip_color),
    Kakaotv("kakaotv", "KakaoTV (카카오TV)", HBrandCategory.Streaming, "#000000", R.drawable.hana_brand_kakaotv, R.drawable.hana_brand_kakaotv_color),
    Kick("kick", "Kick", HBrandCategory.Streaming, "#53fc19", R.drawable.hana_brand_kick, R.drawable.hana_brand_kick_color),
    Tiktok("tiktok", "TikTok", HBrandCategory.Streaming, "#000000", R.drawable.hana_brand_tiktok, R.drawable.hana_brand_tiktok_color),
    Bilibili("bilibili", "Bilibili", HBrandCategory.Streaming, "#00a1d6", R.drawable.hana_brand_bilibili, R.drawable.hana_brand_bilibili_color),
    Niconico("niconico", "niconico", HBrandCategory.Streaming, "#231815", R.drawable.hana_brand_niconico, R.drawable.hana_brand_niconico_color),
    YoutubeMusic("youtube-music", "YouTube Music", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_music, R.drawable.hana_brand_youtube_music_color),
    YoutubeShorts("youtube-shorts", "YouTube Shorts", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_shorts, R.drawable.hana_brand_youtube_shorts_color),
    YoutubeStudio("youtube-studio", "YouTube Studio", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_studio, R.drawable.hana_brand_youtube_studio_color),
    YoutubeGaming("youtube-gaming", "YouTube Gaming", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_gaming, R.drawable.hana_brand_youtube_gaming_color),
    YoutubeKids("youtube-kids", "YouTube Kids", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_kids, R.drawable.hana_brand_youtube_kids_color),
    YoutubeTv("youtube-tv", "YouTube TV", HBrandCategory.Media, "#ff0000", R.drawable.hana_brand_youtube_tv, R.drawable.hana_brand_youtube_tv_color),
    Vimeo("vimeo", "Vimeo", HBrandCategory.Media, "#1ab7ea", R.drawable.hana_brand_vimeo, R.drawable.hana_brand_vimeo_color),
    VimeoLivestream("vimeo-livestream", "Vimeo Livestream", HBrandCategory.Streaming, "#0a0a20", R.drawable.hana_brand_vimeo_livestream, R.drawable.hana_brand_vimeo_livestream_color),
    Dailymotion("dailymotion", "Dailymotion", HBrandCategory.Streaming, "#0a0a0a", R.drawable.hana_brand_dailymotion, R.drawable.hana_brand_dailymotion_color),
    Rumble("rumble", "Rumble", HBrandCategory.Streaming, "#85c742", R.drawable.hana_brand_rumble, R.drawable.hana_brand_rumble_color),
    Floatplane("floatplane", "Floatplane", HBrandCategory.Streaming, "#00aeef", R.drawable.hana_brand_floatplane, R.drawable.hana_brand_floatplane_color),
    Picarto("picarto", "Picarto.TV", HBrandCategory.Streaming, "#1da456", R.drawable.hana_brand_picarto, R.drawable.hana_brand_picarto_color),
    FacebookLive("facebook-live", "Facebook Live", HBrandCategory.Streaming, "#ed4242", R.drawable.hana_brand_facebook_live, R.drawable.hana_brand_facebook_live_color),
    Crunchyroll("crunchyroll", "Crunchyroll", HBrandCategory.Media, "#ff5e00", R.drawable.hana_brand_crunchyroll, R.drawable.hana_brand_crunchyroll_color),
    ParamountPlus("paramount-plus", "Paramount+", HBrandCategory.Media, "#0064ff", R.drawable.hana_brand_paramount_plus, R.drawable.hana_brand_paramount_plus_color),
    Plex("plex", "Plex", HBrandCategory.Media, "#ebaf00", R.drawable.hana_brand_plex, R.drawable.hana_brand_plex_color),
    Tubi("tubi", "Tubi", HBrandCategory.Media, "#7408ff", R.drawable.hana_brand_tubi, R.drawable.hana_brand_tubi_color),
    Itvx("itvx", "ITVx", HBrandCategory.Media, "#deeb52", R.drawable.hana_brand_itvx, R.drawable.hana_brand_itvx_color),
    Tv4play("tv4play", "TV4 Play", HBrandCategory.Media, "#e0001c", R.drawable.hana_brand_tv4play, R.drawable.hana_brand_tv4play_color),
    Viaplay("viaplay", "Viaplay", HBrandCategory.Media, "#fe365f", R.drawable.hana_brand_viaplay, R.drawable.hana_brand_viaplay_color),
    TrillerTv("triller-tv", "TrillerTV", HBrandCategory.Media, "#e61414", R.drawable.hana_brand_triller_tv, R.drawable.hana_brand_triller_tv_color),
    GoogleTv("google-tv", "Google TV", HBrandCategory.Media, "#4285f4", R.drawable.hana_brand_google_tv, R.drawable.hana_brand_google_tv_color),
    Steam("steam", "Steam", HBrandCategory.Streaming, "#000000", R.drawable.hana_brand_steam, R.drawable.hana_brand_steam_color),
    Vlc("vlc", "VLC media player", HBrandCategory.Media, "#ff8800", R.drawable.hana_brand_vlc, R.drawable.hana_brand_vlc_color),
    Netflix("netflix", "Netflix", HBrandCategory.Media, "#e50914", R.drawable.hana_brand_netflix, R.drawable.hana_brand_netflix_color),
    Tving("tving", "TVING (티빙)", HBrandCategory.Media, "#ff153c", R.drawable.hana_brand_tving, R.drawable.hana_brand_tving_color),
    Wavve("wavve", "wavve (웨이브)", HBrandCategory.Media, "#0050ff", R.drawable.hana_brand_wavve, R.drawable.hana_brand_wavve_color),
    Watcha("watcha", "WATCHA (왓챠)", HBrandCategory.Media, "#ff0558", R.drawable.hana_brand_watcha, R.drawable.hana_brand_watcha_color),
    Weverse("weverse", "Weverse (위버스)", HBrandCategory.Media, "#000120", R.drawable.hana_brand_weverse, null),
    Laftel("laftel", "Laftel (라프텔)", HBrandCategory.Media, "#000000", R.drawable.hana_brand_laftel, R.drawable.hana_brand_laftel_color),
    DisneyPlus("disney-plus", "Disney+", HBrandCategory.Media, "#01147c", R.drawable.hana_brand_disney_plus, R.drawable.hana_brand_disney_plus_color),
    PrimeVideo("prime-video", "Prime Video", HBrandCategory.Media, "#00a8e1", R.drawable.hana_brand_prime_video, R.drawable.hana_brand_prime_video_color),
    AppleTv("apple-tv", "Apple TV", HBrandCategory.Media, "#000000", R.drawable.hana_brand_apple_tv, R.drawable.hana_brand_apple_tv_color),
    Melon("melon", "Melon (멜론)", HBrandCategory.Media, "#00cd3c", R.drawable.hana_brand_melon, R.drawable.hana_brand_melon_color),
    AppleMusic("apple-music", "Apple Music", HBrandCategory.Media, "#fa243c", R.drawable.hana_brand_apple_music, R.drawable.hana_brand_apple_music_color),
    Soundcloud("soundcloud", "SoundCloud", HBrandCategory.Media, "#ff5500", R.drawable.hana_brand_soundcloud, R.drawable.hana_brand_soundcloud_color),
    Tidal("tidal", "TIDAL", HBrandCategory.Media, "#000000", R.drawable.hana_brand_tidal, R.drawable.hana_brand_tidal_color),
    Deezer("deezer", "Deezer", HBrandCategory.Media, "#a238ff", R.drawable.hana_brand_deezer, R.drawable.hana_brand_deezer_color),
    Napster("napster", "Napster", HBrandCategory.Media, "#2259ff", R.drawable.hana_brand_napster, R.drawable.hana_brand_napster_color),
    Pandora("pandora", "Pandora", HBrandCategory.Media, "#224099", R.drawable.hana_brand_pandora, R.drawable.hana_brand_pandora_color),
    Lastfm("lastfm", "Last.fm", HBrandCategory.Media, "#d51007", R.drawable.hana_brand_lastfm, R.drawable.hana_brand_lastfm_color),
    Kakaopage("kakaopage", "KakaoPage (카카오페이지)", HBrandCategory.Media, "#000000", R.drawable.hana_brand_kakaopage, R.drawable.hana_brand_kakaopage_color),
    Kakaowebtoon("kakaowebtoon", "Kakao Webtoon (카카오웹툰)", HBrandCategory.Media, "#000000", R.drawable.hana_brand_kakaowebtoon, null),
    Ridi("ridi", "RIDI (리디)", HBrandCategory.Media, "#1e9eff", R.drawable.hana_brand_ridi, R.drawable.hana_brand_ridi_color),
    Millie("millie", "Millie (밀리의서재)", HBrandCategory.Media, "#000000", R.drawable.hana_brand_millie, R.drawable.hana_brand_millie_color),
    Lezhin("lezhin", "Lezhin Comics (레진코믹스)", HBrandCategory.Media, "#ed1c24", R.drawable.hana_brand_lezhin, R.drawable.hana_brand_lezhin_color),
    Toptoon("toptoon", "Toptoon (탑툰)", HBrandCategory.Media, "#0b29ec", R.drawable.hana_brand_toptoon, R.drawable.hana_brand_toptoon_color),
    Webtoon("webtoon", "WEBTOON (네이버웹툰)", HBrandCategory.Naver, "#00d564", R.drawable.hana_brand_webtoon, R.drawable.hana_brand_webtoon_color),
    SamsungPay("samsung-pay", "Samsung Pay", HBrandCategory.Payment, "#1428a0", R.drawable.hana_brand_samsung_pay, R.drawable.hana_brand_samsung_pay_color),
    Lg("lg", "LG", HBrandCategory.Company, "#a50034", R.drawable.hana_brand_lg, R.drawable.hana_brand_lg_color),
    Kia("kia", "Kia", HBrandCategory.Company, "#05141f", R.drawable.hana_brand_kia, R.drawable.hana_brand_kia_color),
    Nexon("nexon", "NEXON", HBrandCategory.Company, "#000000", R.drawable.hana_brand_nexon, R.drawable.hana_brand_nexon_color),
    Pubg("pubg", "PUBG", HBrandCategory.Company, "#f4b942", R.drawable.hana_brand_pubg, R.drawable.hana_brand_pubg_color),
    Kakao("kakao", "Kakao", HBrandCategory.Korea, "#ffcd00", R.drawable.hana_brand_kakao, R.drawable.hana_brand_kakao_color),
    KoreanAir("korean-air", "Korean Air", HBrandCategory.Travel, "#051766", R.drawable.hana_brand_korean_air, R.drawable.hana_brand_korean_air_color),
    AsianaAirlines("asiana-airlines", "Asiana Airlines", HBrandCategory.Travel, "#e60013", R.drawable.hana_brand_asiana_airlines, R.drawable.hana_brand_asiana_airlines_color),
    Coupang("coupang", "Coupang", HBrandCategory.Korea, "#e94b22", R.drawable.hana_brand_coupang, null),
    KakaoBank("kakao-bank", "KakaoBank", HBrandCategory.Payment, "#ffe300", R.drawable.hana_brand_kakao_bank, R.drawable.hana_brand_kakao_bank_color),
    LgEnergySolution("lg-energy-solution", "LG Energy Solution", HBrandCategory.Company, "#ad002a", R.drawable.hana_brand_lg_energy_solution, R.drawable.hana_brand_lg_energy_solution_color),
    LgAiExaone("lg-ai-exaone", "LG AI EXAONE", HBrandCategory.Ai, "#c00c3f", R.drawable.hana_brand_lg_ai_exaone, R.drawable.hana_brand_lg_ai_exaone_color),
    Musinsa("musinsa", "MUSINSA", HBrandCategory.Korea, "#000000", R.drawable.hana_brand_musinsa, null),
    OliveYoung("olive-young", "Olive Young", HBrandCategory.Korea, "#9bc11e", R.drawable.hana_brand_olive_young, null),
    Daiso("daiso", "Daiso", HBrandCategory.Korea, "#e60012", R.drawable.hana_brand_daiso, R.drawable.hana_brand_daiso_color),
    Upbit("upbit", "Upbit", HBrandCategory.Payment, "#093687", R.drawable.hana_brand_upbit, R.drawable.hana_brand_upbit_color),
    KakaoT("kakao-t", "Kakao T", HBrandCategory.Travel, "#20284f", R.drawable.hana_brand_kakao_t, R.drawable.hana_brand_kakao_t_color),
    Daum("daum", "Daum", HBrandCategory.Korea, "#1e84ff", R.drawable.hana_brand_daum, null),
    KakaoEntertainment("kakao-entertainment", "Kakao Entertainment", HBrandCategory.Media, "#000000", R.drawable.hana_brand_kakao_entertainment, R.drawable.hana_brand_kakao_entertainment_color),
    KbKookmin("kb-kookmin", "KB Kookmin Bank", HBrandCategory.Payment, "#ffb800", R.drawable.hana_brand_kb_kookmin, R.drawable.hana_brand_kb_kookmin_color),
    ShinhanBank("shinhan-bank", "Shinhan Bank", HBrandCategory.Payment, "#0046ff", R.drawable.hana_brand_shinhan_bank, null),
    NhBank("nh-bank", "NH NongHyup Bank", HBrandCategory.Payment, "#00a651", R.drawable.hana_brand_nh_bank, R.drawable.hana_brand_nh_bank_color),
    KoreaPost("korea-post", "Korea Post", HBrandCategory.Payment, "#d6001c", R.drawable.hana_brand_korea_post, R.drawable.hana_brand_korea_post_color),
    HyundaiCard("hyundai-card", "Hyundai Card", HBrandCategory.Payment, "#000000", R.drawable.hana_brand_hyundai_card, R.drawable.hana_brand_hyundai_card_color),
    BcCard("bc-card", "BC Card", HBrandCategory.Payment, "#e60012", R.drawable.hana_brand_bc_card, null),
    Sk("sk", "SK Group", HBrandCategory.Company, "#ea002c", R.drawable.hana_brand_sk, R.drawable.hana_brand_sk_color),
    Korail("korail", "Korail", HBrandCategory.Travel, "#0066b3", R.drawable.hana_brand_korail, null),
    Srt("srt", "SRT", HBrandCategory.Travel, "#0f4c81", R.drawable.hana_brand_srt, R.drawable.hana_brand_srt_color),
    JejuAir("jeju-air", "Jeju Air", HBrandCategory.Travel, "#f15a22", R.drawable.hana_brand_jeju_air, R.drawable.hana_brand_jeju_air_color),
    TwayAir("tway-air", "T'way Air", HBrandCategory.Travel, "#e4002b", R.drawable.hana_brand_tway_air, R.drawable.hana_brand_tway_air_color),
    Hanwha("hanwha", "Hanwha", HBrandCategory.Company, "#f37321", R.drawable.hana_brand_hanwha, R.drawable.hana_brand_hanwha_color),
    Lotte("lotte", "Lotte", HBrandCategory.Company, "#ed1c24", R.drawable.hana_brand_lotte, null),
    Cj("cj", "CJ Group", HBrandCategory.Company, "#e31b23", R.drawable.hana_brand_cj, R.drawable.hana_brand_cj_color),
    Ncsoft("ncsoft", "NCSOFT", HBrandCategory.Company, "#000000", R.drawable.hana_brand_ncsoft, R.drawable.hana_brand_ncsoft_color),
    Netmarble("netmarble", "Netmarble", HBrandCategory.Company, "#ff6600", R.drawable.hana_brand_netmarble, null),
    Smilegate("smilegate", "Smilegate", HBrandCategory.Company, "#ff6a00", R.drawable.hana_brand_smilegate, null),
    PearlAbyss("pearl-abyss", "Pearl Abyss", HBrandCategory.Company, "#000000", R.drawable.hana_brand_pearl_abyss, R.drawable.hana_brand_pearl_abyss_color),
    Hybe("hybe", "HYBE", HBrandCategory.Company, "#000000", R.drawable.hana_brand_hybe, R.drawable.hana_brand_hybe_color),
    JypEntertainment("jyp-entertainment", "JYP Entertainment", HBrandCategory.Company, "#000000", R.drawable.hana_brand_jyp_entertainment, R.drawable.hana_brand_jyp_entertainment_color),
    YgEntertainment("yg-entertainment", "YG Entertainment", HBrandCategory.Company, "#262729", R.drawable.hana_brand_yg_entertainment, R.drawable.hana_brand_yg_entertainment_color),
    SmEntertainment("sm-entertainment", "SM Entertainment", HBrandCategory.Company, "#ff3366", R.drawable.hana_brand_sm_entertainment, R.drawable.hana_brand_sm_entertainment_color),
    LgUplus("lg-uplus", "LG U+", HBrandCategory.Company, "#6d6e71", R.drawable.hana_brand_lg_uplus, R.drawable.hana_brand_lg_uplus_color),
    Webos("webos", "webOS", HBrandCategory.Home, "#747a7e", R.drawable.hana_brand_webos, R.drawable.hana_brand_webos_color),
    Galaxy("galaxy", "Samsung Galaxy", HBrandCategory.Korea, "#1428a0", R.drawable.hana_brand_galaxy, R.drawable.hana_brand_galaxy_color),
    Bixby("bixby", "Bixby", HBrandCategory.Ai, "#6b4eff", R.drawable.hana_brand_bixby, null),
    SamsungWallet("samsung-wallet", "Samsung Wallet", HBrandCategory.Payment, "#1428a0", R.drawable.hana_brand_samsung_wallet, R.drawable.hana_brand_samsung_wallet_color),
    OneUi("one-ui", "One UI", HBrandCategory.Korea, "#1428a0", R.drawable.hana_brand_one_ui, R.drawable.hana_brand_one_ui_color),
    SamsungNotes("samsung-notes", "Samsung Notes", HBrandCategory.Korea, "#0084ff", R.drawable.hana_brand_samsung_notes, null),
    Coway("coway", "Coway", HBrandCategory.Home, "#00a8e1", R.drawable.hana_brand_coway, R.drawable.hana_brand_coway_color),
    Emart("emart", "E-mart", HBrandCategory.Korea, "#ffd900", R.drawable.hana_brand_emart, R.drawable.hana_brand_emart_color),
    Cu("cu", "CU", HBrandCategory.Korea, "#652d89", R.drawable.hana_brand_cu, R.drawable.hana_brand_cu_color),
    Gs25("gs25", "GS25", HBrandCategory.Korea, "#00a5b5", R.drawable.hana_brand_gs25, R.drawable.hana_brand_gs25_color),
    SkHynix("sk-hynix", "SK hynix", HBrandCategory.Company, "#e31837", R.drawable.hana_brand_sk_hynix, R.drawable.hana_brand_sk_hynix_color),
    Kbank("kbank", "Kbank", HBrandCategory.Payment, "#000000", R.drawable.hana_brand_kbank, null),
    HanaBank("hana-bank", "Hana Bank", HBrandCategory.Payment, "#008c8c", R.drawable.hana_brand_hana_bank, null),
    WooriBank("woori-bank", "Woori Bank", HBrandCategory.Payment, "#0067ac", R.drawable.hana_brand_woori_bank, R.drawable.hana_brand_woori_bank_color),
    Ibk("ibk", "IBK Industrial Bank of Korea", HBrandCategory.Payment, "#0055a2", R.drawable.hana_brand_ibk, R.drawable.hana_brand_ibk_color),
    Gmarket("gmarket", "Gmarket", HBrandCategory.Korea, "#0028ac", R.drawable.hana_brand_gmarket, R.drawable.hana_brand_gmarket_color),
    SevenEleven("seven-eleven", "7-Eleven", HBrandCategory.Korea, "#f7a600", R.drawable.hana_brand_seven_eleven, null),
    Toss("toss", "Toss", HBrandCategory.Payment, "#0050ff", R.drawable.hana_brand_toss, R.drawable.hana_brand_toss_color),
    Krafton("krafton", "KRAFTON", HBrandCategory.Company, "#000000", R.drawable.hana_brand_krafton, R.drawable.hana_brand_krafton_color),
    LgGram("lg-gram", "LG gram", HBrandCategory.Home, "#a50034", R.drawable.hana_brand_lg_gram, R.drawable.hana_brand_lg_gram_color),
    Skt("skt", "SK Telecom", HBrandCategory.Company, "#e60012", R.drawable.hana_brand_skt, R.drawable.hana_brand_skt_color),
    Posco("posco", "POSCO", HBrandCategory.Company, "#0091b3", R.drawable.hana_brand_posco, R.drawable.hana_brand_posco_color),
    Hejhome("hejhome", "Hejhome", HBrandCategory.Home, "#212121", R.drawable.hana_brand_hejhome, R.drawable.hana_brand_hejhome_color),
    Socar("socar", "SoCar", HBrandCategory.Travel, "#3393ff", R.drawable.hana_brand_socar, R.drawable.hana_brand_socar_color),
    CoupangEats("coupang-eats", "Coupang Eats", HBrandCategory.Korea, "#0c1a2b", R.drawable.hana_brand_coupang_eats, null),
    Genesis("genesis", "Genesis", HBrandCategory.Company, "#111111", R.drawable.hana_brand_genesis, R.drawable.hana_brand_genesis_color),
    Tmap("tmap", "TMAP", HBrandCategory.Travel, "#994aff", R.drawable.hana_brand_tmap, R.drawable.hana_brand_tmap_color),
    Wanted("wanted", "Wanted", HBrandCategory.Work, "#ff8ebd", R.drawable.hana_brand_wanted, null),
    Jobkorea("jobkorea", "JobKorea", HBrandCategory.Work, "#083ccc", R.drawable.hana_brand_jobkorea, R.drawable.hana_brand_jobkorea_color),
    Remember("remember", "Remember", HBrandCategory.Work, "#0055ff", R.drawable.hana_brand_remember, R.drawable.hana_brand_remember_color),
    TWorld("t-world", "T world", HBrandCategory.Company, "#e6007e", R.drawable.hana_brand_t_world, R.drawable.hana_brand_t_world_color),
    HyundaiMotor("hyundai-motor", "Hyundai Motor", HBrandCategory.Company, "#002c5e", R.drawable.hana_brand_hyundai_motor, R.drawable.hana_brand_hyundai_motor_color),
    YeogiEottae("yeogi-eottae", "Yeogi Eottae", HBrandCategory.Travel, "#ff4752", R.drawable.hana_brand_yeogi_eottae, R.drawable.hana_brand_yeogi_eottae_color),
    Kakaopay("kakaopay", "KakaoPay", HBrandCategory.Payment, "#ffeb00", R.drawable.hana_brand_kakaopay, R.drawable.hana_brand_kakaopay_color),
    Gs("gs", "GS Group", HBrandCategory.Company, "#0068b7", R.drawable.hana_brand_gs, null),
    SkInnovation("sk-innovation", "SK innovation", HBrandCategory.Company, "#f46f19", R.drawable.hana_brand_sk_innovation, R.drawable.hana_brand_sk_innovation_color),
    Hanjin("hanjin", "Hanjin Group", HBrandCategory.Company, "#0a2f87", R.drawable.hana_brand_hanjin, R.drawable.hana_brand_hanjin_color),
    HyundaiCapital("hyundai-capital", "Hyundai Capital", HBrandCategory.Payment, "#2f79d9", R.drawable.hana_brand_hyundai_capital, R.drawable.hana_brand_hyundai_capital_color),
    HyundaiMarineFire("hyundai-marine-fire", "Hyundai Marine & Fire Insurance", HBrandCategory.Payment, "#003070", R.drawable.hana_brand_hyundai_marine_fire, R.drawable.hana_brand_hyundai_marine_fire_color),
    HdHyundai("hd-hyundai", "HD Hyundai", HBrandCategory.Company, "#012f87", R.drawable.hana_brand_hd_hyundai, R.drawable.hana_brand_hd_hyundai_color),
    SamsungFire("samsung-fire", "Samsung Fire & Marine Insurance", HBrandCategory.Payment, "#003f98", R.drawable.hana_brand_samsung_fire, R.drawable.hana_brand_samsung_fire_color),
    SamsungTvPlus("samsung-tv-plus", "Samsung TV Plus", HBrandCategory.Streaming, "#ff4f1a", R.drawable.hana_brand_samsung_tv_plus, R.drawable.hana_brand_samsung_tv_plus_color),
    SamsungFlow("samsung-flow", "Samsung Flow", HBrandCategory.Korea, "#0096d2", R.drawable.hana_brand_samsung_flow, R.drawable.hana_brand_samsung_flow_color),
    SamsungMedison("samsung-medison", "Samsung Medison", HBrandCategory.Company, "#00a0e9", R.drawable.hana_brand_samsung_medison, R.drawable.hana_brand_samsung_medison_color),
    SamsungHeavy("samsung-heavy", "Samsung Heavy Industries", HBrandCategory.Company, "#034ea2", R.drawable.hana_brand_samsung_heavy, R.drawable.hana_brand_samsung_heavy_color),
    LotteWellfood("lotte-wellfood", "Lotte Wellfood", HBrandCategory.Company, "#dc2930", R.drawable.hana_brand_lotte_wellfood, null),
    LgHellovision("lg-hellovision", "LG HelloVision", HBrandCategory.Media, "#a50034", R.drawable.hana_brand_lg_hellovision, R.drawable.hana_brand_lg_hellovision_color),
    Binggrae("binggrae", "Binggrae", HBrandCategory.Company, "#231f20", R.drawable.hana_brand_binggrae, R.drawable.hana_brand_binggrae_color),
    KiaTigers("kia-tigers", "Kia Tigers", HBrandCategory.Company, "#ed1b23", R.drawable.hana_brand_kia_tigers, R.drawable.hana_brand_kia_tigers_color),
    Class101("class101", "CLASS101", HBrandCategory.Work, "#ff4d2e", R.drawable.hana_brand_class101, R.drawable.hana_brand_class101_color),
    LgElectronics("lg-electronics", "LG Electronics", HBrandCategory.Home, "#a50034", R.drawable.hana_brand_lg_electronics, R.drawable.hana_brand_lg_electronics_color),
    NolUniverse("nol-universe", "NOL universe (Yanolja)", HBrandCategory.Travel, "#000000", R.drawable.hana_brand_nol_universe, R.drawable.hana_brand_nol_universe_color),
    NaverWhale("naver-whale", "NAVER Whale", HBrandCategory.Browser, "#333333", R.drawable.hana_brand_naver_whale, R.drawable.hana_brand_naver_whale_color),
    NaverBand("naver-band", "BAND", HBrandCategory.Naver, "#00ee65", R.drawable.hana_brand_naver_band, R.drawable.hana_brand_naver_band_color),
    NaverPapago("naver-papago", "Papago", HBrandCategory.Naver, "#00a2ff", R.drawable.hana_brand_naver_papago, null),
    NaverMybox("naver-mybox", "NAVER MYBOX", HBrandCategory.Naver, "#03c71e", R.drawable.hana_brand_naver_mybox, R.drawable.hana_brand_naver_mybox_color),
    NaverSmartstore("naver-smartstore", "NAVER Smart Store", HBrandCategory.Naver, "#03c75a", R.drawable.hana_brand_naver_smartstore, R.drawable.hana_brand_naver_smartstore_color),
    NaverCloud("naver-cloud", "NAVER Cloud Platform", HBrandCategory.Naver, "#03c75a", R.drawable.hana_brand_naver_cloud, R.drawable.hana_brand_naver_cloud_color),
    NaverWorks("naver-works", "NAVER WORKS", HBrandCategory.Naver, "#0563eb", R.drawable.hana_brand_naver_works, R.drawable.hana_brand_naver_works_color),
    NaverMembership("naver-membership", "NAVER Plus Membership", HBrandCategory.Naver, "#00e309", R.drawable.hana_brand_naver_membership, R.drawable.hana_brand_naver_membership_color),
    NaverPay("naver-pay", "NAVER Pay", HBrandCategory.Naver, "#03c75a", R.drawable.hana_brand_naver_pay, R.drawable.hana_brand_naver_pay_color),
    NaverStock("naver-stock", "NAVER 증권", HBrandCategory.Naver, "#000000", R.drawable.hana_brand_naver_stock, R.drawable.hana_brand_naver_stock_color),
    NaverKin("naver-kin", "NAVER 지식iN", HBrandCategory.Naver, "#000000", R.drawable.hana_brand_naver_kin, R.drawable.hana_brand_naver_kin_color),
    NaverTv("naver-tv", "NAVER TV", HBrandCategory.Naver, "#3c3c3c", R.drawable.hana_brand_naver_tv, R.drawable.hana_brand_naver_tv_color),
    NaverBlog("naver-blog", "NAVER Blog", HBrandCategory.Naver, "#3ca147", R.drawable.hana_brand_naver_blog, R.drawable.hana_brand_naver_blog_color),
    Chzzk("chzzk", "CHZZK", HBrandCategory.Streaming, "#00ffa3", R.drawable.hana_brand_chzzk, R.drawable.hana_brand_chzzk_color),
    Zepeto("zepeto", "ZEPETO", HBrandCategory.Korea, "#5c46ff", R.drawable.hana_brand_zepeto, R.drawable.hana_brand_zepeto_color),
    Snow("snow", "SNOW", HBrandCategory.Korea, "#00cdf5", R.drawable.hana_brand_snow, R.drawable.hana_brand_snow_color),
    Clova("clova", "CLOVA", HBrandCategory.Naver, "#05d484", R.drawable.hana_brand_clova, R.drawable.hana_brand_clova_color),
    HyperclovaX("hyperclova-x", "HyperCLOVA X", HBrandCategory.Naver, "#07c9ff", R.drawable.hana_brand_hyperclova_x, R.drawable.hana_brand_hyperclova_x_color),
    Vibe("vibe", "VIBE", HBrandCategory.Naver, "#ff1260", R.drawable.hana_brand_vibe, R.drawable.hana_brand_vibe_color),
    Line("line", "LINE", HBrandCategory.Messenger, "#00c300", R.drawable.hana_brand_line, R.drawable.hana_brand_line_color),
    Langgraph("langgraph", "LangGraph", HBrandCategory.Ai, "#7fc8ff", R.drawable.hana_brand_langgraph, R.drawable.hana_brand_langgraph_color),
    Crewai("crewai", "CrewAI", HBrandCategory.Ai, "#ff5a50", R.drawable.hana_brand_crewai, R.drawable.hana_brand_crewai_color),
    Replicate("replicate", "Replicate", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_replicate, R.drawable.hana_brand_replicate_color),
    Modal("modal", "Modal", HBrandCategory.Ai, "#7fee64", R.drawable.hana_brand_modal, R.drawable.hana_brand_modal_color),
    N8n("n8n", "n8n", HBrandCategory.Ai, "#ff91ac", R.drawable.hana_brand_n8n, R.drawable.hana_brand_n8n_color),
    Zapier("zapier", "Zapier", HBrandCategory.Work, "#ff4f00", R.drawable.hana_brand_zapier, R.drawable.hana_brand_zapier_color),
    Make("make", "Make", HBrandCategory.Work, "#6d00cc", R.drawable.hana_brand_make, R.drawable.hana_brand_make_color),
    Airtable("airtable", "Airtable", HBrandCategory.Work, "#18bfff", R.drawable.hana_brand_airtable, R.drawable.hana_brand_airtable_color),
    Asana("asana", "Asana", HBrandCategory.Work, "#f06a6a", R.drawable.hana_brand_asana, R.drawable.hana_brand_asana_color),
    Todoist("todoist", "Todoist", HBrandCategory.Work, "#e44332", R.drawable.hana_brand_todoist, R.drawable.hana_brand_todoist_color),
    Ticktick("ticktick", "TickTick", HBrandCategory.Work, "#4772fa", R.drawable.hana_brand_ticktick, R.drawable.hana_brand_ticktick_color),
    Clickup("clickup", "ClickUp", HBrandCategory.Work, "#7b68ee", R.drawable.hana_brand_clickup, R.drawable.hana_brand_clickup_color),
    Zoom("zoom", "Zoom", HBrandCategory.Work, "#0b5cff", R.drawable.hana_brand_zoom, R.drawable.hana_brand_zoom_color),
    Dropbox("dropbox", "Dropbox", HBrandCategory.Work, "#0061ff", R.drawable.hana_brand_dropbox, R.drawable.hana_brand_dropbox_color),
    Box("box", "Box", HBrandCategory.Work, "#0061d5", R.drawable.hana_brand_box, R.drawable.hana_brand_box_color),
    Evernote("evernote", "Evernote", HBrandCategory.Work, "#00a82d", R.drawable.hana_brand_evernote, R.drawable.hana_brand_evernote_color),
    Miro("miro", "Miro", HBrandCategory.Work, "#050038", R.drawable.hana_brand_miro, R.drawable.hana_brand_miro_color),
    Excalidraw("excalidraw", "Excalidraw", HBrandCategory.Work, "#6965db", R.drawable.hana_brand_excalidraw, R.drawable.hana_brand_excalidraw_color),
    Stackoverflow("stackoverflow", "Stack Overflow", HBrandCategory.Community, "#f58025", R.drawable.hana_brand_stackoverflow, R.drawable.hana_brand_stackoverflow_color),
    Stackexchange("stackexchange", "Stack Exchange", HBrandCategory.Community, "#1e5397", R.drawable.hana_brand_stackexchange, R.drawable.hana_brand_stackexchange_color),
    Devdotto("devdotto", "dev.to", HBrandCategory.Community, "#0a0a0a", R.drawable.hana_brand_devdotto, R.drawable.hana_brand_devdotto_color),
    Hashnode("hashnode", "Hashnode", HBrandCategory.Community, "#2962ff", R.drawable.hana_brand_hashnode, R.drawable.hana_brand_hashnode_color),
    Codesandbox("codesandbox", "CodeSandbox", HBrandCategory.Community, "#151515", R.drawable.hana_brand_codesandbox, R.drawable.hana_brand_codesandbox_color),
    Replit("replit", "Replit", HBrandCategory.Community, "#f26207", R.drawable.hana_brand_replit, R.drawable.hana_brand_replit_color),
    Kaggle("kaggle", "Kaggle", HBrandCategory.Community, "#20beff", R.drawable.hana_brand_kaggle, R.drawable.hana_brand_kaggle_color),
    Leetcode("leetcode", "LeetCode", HBrandCategory.Community, "#ffa116", R.drawable.hana_brand_leetcode, R.drawable.hana_brand_leetcode_color),
    Hackerrank("hackerrank", "HackerRank", HBrandCategory.Community, "#00ea64", R.drawable.hana_brand_hackerrank, R.drawable.hana_brand_hackerrank_color),
    Databricks("databricks", "Databricks", HBrandCategory.Cloud, "#ff3621", R.drawable.hana_brand_databricks, R.drawable.hana_brand_databricks_color),
    Snowflake("snowflake", "Snowflake", HBrandCategory.Cloud, "#29b5e8", R.drawable.hana_brand_snowflake, R.drawable.hana_brand_snowflake_color),
    Apacheairflow("apacheairflow", "Apache Airflow", HBrandCategory.Cloud, "#017cee", R.drawable.hana_brand_apacheairflow, R.drawable.hana_brand_apacheairflow_color),
    Apachekafka("apachekafka", "Apache Kafka", HBrandCategory.Cloud, "#231f20", R.drawable.hana_brand_apachekafka, R.drawable.hana_brand_apachekafka_color),
    Apacheflink("apacheflink", "Apache Flink", HBrandCategory.Cloud, "#e6526f", R.drawable.hana_brand_apacheflink, R.drawable.hana_brand_apacheflink_color),
    Duckdb("duckdb", "DuckDB", HBrandCategory.Cloud, "#fff000", R.drawable.hana_brand_duckdb, R.drawable.hana_brand_duckdb_color),
    Mongodb("mongodb", "MongoDB", HBrandCategory.Cloud, "#47a248", R.drawable.hana_brand_mongodb, R.drawable.hana_brand_mongodb_color),
    Mariadb("mariadb", "MariaDB", HBrandCategory.Cloud, "#003545", R.drawable.hana_brand_mariadb, R.drawable.hana_brand_mariadb_color),
    Mysql("mysql", "MySQL", HBrandCategory.Cloud, "#4479a1", R.drawable.hana_brand_mysql, R.drawable.hana_brand_mysql_color),
    Elasticsearch("elasticsearch", "Elasticsearch", HBrandCategory.Cloud, "#005571", R.drawable.hana_brand_elasticsearch, R.drawable.hana_brand_elasticsearch_color),
    Opensearch("opensearch", "OpenSearch", HBrandCategory.Cloud, "#005eb8", R.drawable.hana_brand_opensearch, R.drawable.hana_brand_opensearch_color),
    Meilisearch("meilisearch", "Meilisearch", HBrandCategory.Cloud, "#ff5caa", R.drawable.hana_brand_meilisearch, R.drawable.hana_brand_meilisearch_color),
    Neo4j("neo4j", "Neo4j", HBrandCategory.Cloud, "#4581c3", R.drawable.hana_brand_neo4j, R.drawable.hana_brand_neo4j_color),
    Influxdb("influxdb", "InfluxDB", HBrandCategory.Cloud, "#22adf6", R.drawable.hana_brand_influxdb, R.drawable.hana_brand_influxdb_color),
    Prometheus("prometheus", "Prometheus", HBrandCategory.Cloud, "#e6522c", R.drawable.hana_brand_prometheus, R.drawable.hana_brand_prometheus_color),
    Opentelemetry("opentelemetry", "OpenTelemetry", HBrandCategory.Cloud, "#000000", R.drawable.hana_brand_opentelemetry, R.drawable.hana_brand_opentelemetry_color),
    Ansible("ansible", "Ansible", HBrandCategory.Cloud, "#ee0000", R.drawable.hana_brand_ansible, R.drawable.hana_brand_ansible_color),
    Puppet("puppet", "Puppet", HBrandCategory.Cloud, "#ffae1a", R.drawable.hana_brand_puppet, R.drawable.hana_brand_puppet_color),
    Chef("chef", "Chef", HBrandCategory.Cloud, "#f09820", R.drawable.hana_brand_chef, R.drawable.hana_brand_chef_color),
    Pulumi("pulumi", "Pulumi", HBrandCategory.Cloud, "#8a3391", R.drawable.hana_brand_pulumi, R.drawable.hana_brand_pulumi_color),
    Packer("packer", "Packer", HBrandCategory.Cloud, "#02a8ef", R.drawable.hana_brand_packer, R.drawable.hana_brand_packer_color),
    Nomad("nomad", "Nomad", HBrandCategory.Cloud, "#00ca8e", R.drawable.hana_brand_nomad, R.drawable.hana_brand_nomad_color),
    Consul("consul", "Consul", HBrandCategory.Cloud, "#f24c53", R.drawable.hana_brand_consul, R.drawable.hana_brand_consul_color),
    Vault("vault", "Vault", HBrandCategory.Cloud, "#ffec6e", R.drawable.hana_brand_vault, R.drawable.hana_brand_vault_color),
    Caddy("caddy", "Caddy", HBrandCategory.Cloud, "#1f88c0", R.drawable.hana_brand_caddy, R.drawable.hana_brand_caddy_color),
    Portainer("portainer", "Portainer", HBrandCategory.Cloud, "#13bef9", R.drawable.hana_brand_portainer, R.drawable.hana_brand_portainer_color),
    Rancher("rancher", "Rancher", HBrandCategory.Cloud, "#0075a8", R.drawable.hana_brand_rancher, R.drawable.hana_brand_rancher_color),
    K3s("k3s", "K3s", HBrandCategory.Cloud, "#ffc61c", R.drawable.hana_brand_k3s, R.drawable.hana_brand_k3s_color),
    Argo("argo", "Argo", HBrandCategory.Cloud, "#ef7b4d", R.drawable.hana_brand_argo, R.drawable.hana_brand_argo_color),
    Helm("helm", "Helm", HBrandCategory.Cloud, "#0f1689", R.drawable.hana_brand_helm, R.drawable.hana_brand_helm_color),
    Flux("flux", "Flux", HBrandCategory.Cloud, "#5468ff", R.drawable.hana_brand_flux, R.drawable.hana_brand_flux_color),
    Redhat("redhat", "Red Hat", HBrandCategory.Cloud, "#ee0000", R.drawable.hana_brand_redhat, R.drawable.hana_brand_redhat_color),
    Fedora("fedora", "Fedora", HBrandCategory.Cloud, "#51a2da", R.drawable.hana_brand_fedora, R.drawable.hana_brand_fedora_color),
    Opensuse("opensuse", "openSUSE", HBrandCategory.Cloud, "#73ba25", R.drawable.hana_brand_opensuse, R.drawable.hana_brand_opensuse_color),
    Archlinux("archlinux", "Arch Linux", HBrandCategory.Cloud, "#1793d1", R.drawable.hana_brand_archlinux, R.drawable.hana_brand_archlinux_color),
    Nixos("nixos", "NixOS", HBrandCategory.Cloud, "#5277c3", R.drawable.hana_brand_nixos, R.drawable.hana_brand_nixos_color),
    Freebsd("freebsd", "FreeBSD", HBrandCategory.Cloud, "#ab2b28", R.drawable.hana_brand_freebsd, R.drawable.hana_brand_freebsd_color),
    Openbsd("openbsd", "OpenBSD", HBrandCategory.Cloud, "#f2ca30", R.drawable.hana_brand_openbsd, R.drawable.hana_brand_openbsd_color),
    Digitalocean("digitalocean", "DigitalOcean", HBrandCategory.Cloud, "#0080ff", R.drawable.hana_brand_digitalocean, R.drawable.hana_brand_digitalocean_color),
    Vultr("vultr", "Vultr", HBrandCategory.Cloud, "#007bfc", R.drawable.hana_brand_vultr, R.drawable.hana_brand_vultr_color),
    Scaleway("scaleway", "Scaleway", HBrandCategory.Cloud, "#4f0599", R.drawable.hana_brand_scaleway, R.drawable.hana_brand_scaleway_color),
    Akamai("akamai", "Akamai", HBrandCategory.Cloud, "#0096d6", R.drawable.hana_brand_akamai, R.drawable.hana_brand_akamai_color),
    Fastly("fastly", "Fastly", HBrandCategory.Cloud, "#ff282d", R.drawable.hana_brand_fastly, R.drawable.hana_brand_fastly_color),
    Bunnydotnet("bunnydotnet", "bunny.net", HBrandCategory.Cloud, "#ffaa49", R.drawable.hana_brand_bunnydotnet, R.drawable.hana_brand_bunnydotnet_color),
    Flydotio("flydotio", "Fly.io", HBrandCategory.Cloud, "#24175b", R.drawable.hana_brand_flydotio, R.drawable.hana_brand_flydotio_color),
    Render("render", "Render", HBrandCategory.Cloud, "#000000", R.drawable.hana_brand_render, R.drawable.hana_brand_render_color),
    Netlify("netlify", "Netlify", HBrandCategory.Cloud, "#000000", R.drawable.hana_brand_netlify, R.drawable.hana_brand_netlify_color),
    Deno("deno", "Deno", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_deno, R.drawable.hana_brand_deno_color),
    Turborepo("turborepo", "Turborepo", HBrandCategory.Dev, "#ff1e56", R.drawable.hana_brand_turborepo, R.drawable.hana_brand_turborepo_color),
    Biome("biome", "Biome", HBrandCategory.Dev, "#60a5fa", R.drawable.hana_brand_biome, R.drawable.hana_brand_biome_color),
    Oxc("oxc", "Oxc", HBrandCategory.Dev, "#00f7f1", R.drawable.hana_brand_oxc, R.drawable.hana_brand_oxc_color),
    Rolldown("rolldown", "Rolldown", HBrandCategory.Dev, "#ff4100", R.drawable.hana_brand_rolldown, R.drawable.hana_brand_rolldown_color),
    Cypress("cypress", "Cypress", HBrandCategory.Dev, "#69d3a7", R.drawable.hana_brand_cypress, R.drawable.hana_brand_cypress_color),
    Selenium("selenium", "Selenium", HBrandCategory.Dev, "#43b02a", R.drawable.hana_brand_selenium, R.drawable.hana_brand_selenium_color),
    Postman("postman", "Postman", HBrandCategory.Dev, "#ff6c37", R.drawable.hana_brand_postman, R.drawable.hana_brand_postman_color),
    Insomnia("insomnia", "Insomnia", HBrandCategory.Dev, "#4000bf", R.drawable.hana_brand_insomnia, R.drawable.hana_brand_insomnia_color),
    Hoppscotch("hoppscotch", "Hoppscotch", HBrandCategory.Dev, "#09090b", R.drawable.hana_brand_hoppscotch, R.drawable.hana_brand_hoppscotch_color),
    Bruno("bruno", "Bruno", HBrandCategory.Dev, "#f4aa41", R.drawable.hana_brand_bruno, R.drawable.hana_brand_bruno_color),
    Swagger("swagger", "Swagger", HBrandCategory.Dev, "#85ea2d", R.drawable.hana_brand_swagger, R.drawable.hana_brand_swagger_color),
    Gitkraken("gitkraken", "GitKraken", HBrandCategory.Dev, "#179287", R.drawable.hana_brand_gitkraken, R.drawable.hana_brand_gitkraken_color),
    Sourcetree("sourcetree", "Sourcetree", HBrandCategory.Dev, "#0052cc", R.drawable.hana_brand_sourcetree, R.drawable.hana_brand_sourcetree_color),
    Bitbucket("bitbucket", "Bitbucket", HBrandCategory.Dev, "#0052cc", R.drawable.hana_brand_bitbucket, R.drawable.hana_brand_bitbucket_color),
    Sourcehut("sourcehut", "SourceHut", HBrandCategory.Dev, "#000000", R.drawable.hana_brand_sourcehut, R.drawable.hana_brand_sourcehut_color),
    Codeberg("codeberg", "Codeberg", HBrandCategory.Dev, "#2185d0", R.drawable.hana_brand_codeberg, R.drawable.hana_brand_codeberg_color),
    Gerrit("gerrit", "Gerrit", HBrandCategory.Dev, "#eeeeee", R.drawable.hana_brand_gerrit, R.drawable.hana_brand_gerrit_color),
    Jenkins("jenkins", "Jenkins", HBrandCategory.Dev, "#d24939", R.drawable.hana_brand_jenkins, R.drawable.hana_brand_jenkins_color),
    Circleci("circleci", "CircleCI", HBrandCategory.Dev, "#343434", R.drawable.hana_brand_circleci, R.drawable.hana_brand_circleci_color),
    Buildkite("buildkite", "Buildkite", HBrandCategory.Dev, "#14cc80", R.drawable.hana_brand_buildkite, R.drawable.hana_brand_buildkite_color),
    Travisci("travisci", "Travis CI", HBrandCategory.Dev, "#3eaaaf", R.drawable.hana_brand_travisci, R.drawable.hana_brand_travisci_color),
    Zerotier("zerotier", "ZeroTier", HBrandCategory.Security, "#ffb441", R.drawable.hana_brand_zerotier, R.drawable.hana_brand_zerotier_color),
    Openvpn("openvpn", "OpenVPN", HBrandCategory.Security, "#ea7e20", R.drawable.hana_brand_openvpn, R.drawable.hana_brand_openvpn_color),
    Pfsense("pfsense", "pfSense", HBrandCategory.Security, "#212121", R.drawable.hana_brand_pfsense, R.drawable.hana_brand_pfsense_color),
    Opnsense("opnsense", "OPNsense", HBrandCategory.Security, "#e44a20", R.drawable.hana_brand_opnsense, R.drawable.hana_brand_opnsense_color),
    Adguard("adguard", "AdGuard", HBrandCategory.Security, "#68bc71", R.drawable.hana_brand_adguard, R.drawable.hana_brand_adguard_color),
    Pihole("pihole", "Pi-hole", HBrandCategory.Security, "#96060c", R.drawable.hana_brand_pihole, R.drawable.hana_brand_pihole_color),
    Frigate("frigate", "Frigate", HBrandCategory.Cloud, "#000000", R.drawable.hana_brand_frigate, R.drawable.hana_brand_frigate_color),
    Immich("immich", "Immich", HBrandCategory.Cloud, "#4250af", R.drawable.hana_brand_immich, R.drawable.hana_brand_immich_color),
    Paperlessngx("paperlessngx", "Paperless-ngx", HBrandCategory.Cloud, "#17541f", R.drawable.hana_brand_paperlessngx, R.drawable.hana_brand_paperlessngx_color),
    Nextcloud("nextcloud", "Nextcloud", HBrandCategory.Cloud, "#0082c9", R.drawable.hana_brand_nextcloud, R.drawable.hana_brand_nextcloud_color),
    Syncthing("syncthing", "Syncthing", HBrandCategory.Cloud, "#0891d1", R.drawable.hana_brand_syncthing, R.drawable.hana_brand_syncthing_color),
    Synology("synology", "Synology", HBrandCategory.Cloud, "#b5b5b6", R.drawable.hana_brand_synology, R.drawable.hana_brand_synology_color),
    Truenas("truenas", "TrueNAS", HBrandCategory.Cloud, "#0095d5", R.drawable.hana_brand_truenas, R.drawable.hana_brand_truenas_color),
    Unraid("unraid", "Unraid", HBrandCategory.Cloud, "#f15a2c", R.drawable.hana_brand_unraid, R.drawable.hana_brand_unraid_color),
    Tplink("tplink", "TP-Link", HBrandCategory.Home, "#4acbd6", R.drawable.hana_brand_tplink, R.drawable.hana_brand_tplink_color),
    Ring("ring", "Ring", HBrandCategory.Home, "#1c9ad6", R.drawable.hana_brand_ring, R.drawable.hana_brand_ring_color),
    Garmin("garmin", "Garmin", HBrandCategory.Home, "#000000", R.drawable.hana_brand_garmin, R.drawable.hana_brand_garmin_color),
    Fitbit("fitbit", "Fitbit", HBrandCategory.Home, "#00b0b9", R.drawable.hana_brand_fitbit, R.drawable.hana_brand_fitbit_color),
    Bitwarden("bitwarden", "Bitwarden", HBrandCategory.Security, "#175ddc", R.drawable.hana_brand_bitwarden, R.drawable.hana_brand_bitwarden_color),
    Proton("proton", "Proton", HBrandCategory.Security, "#6d4aff", R.drawable.hana_brand_proton, R.drawable.hana_brand_proton_color),
    Protonmail("protonmail", "Proton Mail", HBrandCategory.Security, "#6d4aff", R.drawable.hana_brand_protonmail, R.drawable.hana_brand_protonmail_color),
    Protonvpn("protonvpn", "Proton VPN", HBrandCategory.Security, "#66deb1", R.drawable.hana_brand_protonvpn, R.drawable.hana_brand_protonvpn_color),
    Signal("signal", "Signal", HBrandCategory.Messenger, "#3b45fd", R.drawable.hana_brand_signal, R.drawable.hana_brand_signal_color),
    Element("element", "Element", HBrandCategory.Messenger, "#0dbd8b", R.drawable.hana_brand_element, R.drawable.hana_brand_element_color),
    Matrix("matrix", "Matrix", HBrandCategory.Messenger, "#000000", R.drawable.hana_brand_matrix, R.drawable.hana_brand_matrix_color),
    Simplelogin("simplelogin", "SimpleLogin", HBrandCategory.Security, "#ea319f", R.drawable.hana_brand_simplelogin, R.drawable.hana_brand_simplelogin_color),
    Passbolt("passbolt", "Passbolt", HBrandCategory.Security, "#d40101", R.drawable.hana_brand_passbolt, R.drawable.hana_brand_passbolt_color),
    Authentik("authentik", "Authentik", HBrandCategory.Security, "#fd4b2d", R.drawable.hana_brand_authentik, R.drawable.hana_brand_authentik_color),
    Keycloak("keycloak", "Keycloak", HBrandCategory.Security, "#4d4d4d", R.drawable.hana_brand_keycloak, R.drawable.hana_brand_keycloak_color),
    Authelia("authelia", "Authelia", HBrandCategory.Security, "#113155", R.drawable.hana_brand_authelia, R.drawable.hana_brand_authelia_color),
    Letsencrypt("letsencrypt", "Let's Encrypt", HBrandCategory.Security, "#003a70", R.drawable.hana_brand_letsencrypt, R.drawable.hana_brand_letsencrypt_color),
    Trivy("trivy", "Trivy", HBrandCategory.Security, "#1904da", R.drawable.hana_brand_trivy, R.drawable.hana_brand_trivy_color),
    Snyk("snyk", "Snyk", HBrandCategory.Security, "#4c4a73", R.drawable.hana_brand_snyk, R.drawable.hana_brand_snyk_color),
    Dependabot("dependabot", "Dependabot", HBrandCategory.Security, "#025e8c", R.drawable.hana_brand_dependabot, R.drawable.hana_brand_dependabot_color),
    Socket("socket", "Socket", HBrandCategory.Security, "#c93cd7", R.drawable.hana_brand_socket, R.drawable.hana_brand_socket_color),
    Strava("strava", "Strava", HBrandCategory.Travel, "#fc4c02", R.drawable.hana_brand_strava, R.drawable.hana_brand_strava_color),
    Alltrails("alltrails", "AllTrails", HBrandCategory.Travel, "#142800", R.drawable.hana_brand_alltrails, R.drawable.hana_brand_alltrails_color),
    Komoot("komoot", "Komoot", HBrandCategory.Travel, "#6aa127", R.drawable.hana_brand_komoot, R.drawable.hana_brand_komoot_color),
    Geocaching("geocaching", "Geocaching", HBrandCategory.Travel, "#00874d", R.drawable.hana_brand_geocaching, R.drawable.hana_brand_geocaching_color),
    Waze("waze", "Waze", HBrandCategory.Travel, "#33ccff", R.drawable.hana_brand_waze, R.drawable.hana_brand_waze_color),
    Here("here", "HERE", HBrandCategory.Travel, "#00afaa", R.drawable.hana_brand_here, R.drawable.hana_brand_here_color),
    Uber("uber", "Uber", HBrandCategory.Travel, "#000000", R.drawable.hana_brand_uber, R.drawable.hana_brand_uber_color),
    Lyft("lyft", "Lyft", HBrandCategory.Travel, "#ff00bf", R.drawable.hana_brand_lyft, R.drawable.hana_brand_lyft_color),
    Grab("grab", "Grab", HBrandCategory.Travel, "#00b14f", R.drawable.hana_brand_grab, R.drawable.hana_brand_grab_color),
    Tripdotcom("tripdotcom", "Trip.com", HBrandCategory.Travel, "#287dfa", R.drawable.hana_brand_tripdotcom, R.drawable.hana_brand_tripdotcom_color),
    Tripadvisor("tripadvisor", "Tripadvisor", HBrandCategory.Travel, "#34e0a1", R.drawable.hana_brand_tripadvisor, R.drawable.hana_brand_tripadvisor_color),
    Expedia("expedia", "Expedia", HBrandCategory.Travel, "#191e3b", R.drawable.hana_brand_expedia, R.drawable.hana_brand_expedia_color),
    Trivago("trivago", "trivago", HBrandCategory.Travel, "#e32851", R.drawable.hana_brand_trivago, R.drawable.hana_brand_trivago_color),
    Klook("klook", "Klook", HBrandCategory.Travel, "#ff5722", R.drawable.hana_brand_klook, R.drawable.hana_brand_klook_color),
    Flightaware("flightaware", "Flightaware", HBrandCategory.Travel, "#19315b", R.drawable.hana_brand_flightaware, R.drawable.hana_brand_flightaware_color),
    Deutschebahn("deutschebahn", "Deutsche Bahn", HBrandCategory.Travel, "#f01414", R.drawable.hana_brand_deutschebahn, R.drawable.hana_brand_deutschebahn_color),
    Sncf("sncf", "SNCF", HBrandCategory.Travel, "#ca0939", R.drawable.hana_brand_sncf, R.drawable.hana_brand_sncf_color),
    Ryanair("ryanair", "Ryanair", HBrandCategory.Travel, "#073590", R.drawable.hana_brand_ryanair, R.drawable.hana_brand_ryanair_color),
    Easyjet("easyjet", "easyJet", HBrandCategory.Travel, "#ff6600", R.drawable.hana_brand_easyjet, R.drawable.hana_brand_easyjet_color),
    Qatarairways("qatarairways", "Qatar Airways", HBrandCategory.Travel, "#5c0d34", R.drawable.hana_brand_qatarairways, R.drawable.hana_brand_qatarairways_color),
    Qantas("qantas", "Qantas", HBrandCategory.Travel, "#e40000", R.drawable.hana_brand_qantas, R.drawable.hana_brand_qantas_color),
    Delta("delta", "Delta", HBrandCategory.Travel, "#003366", R.drawable.hana_brand_delta, R.drawable.hana_brand_delta_color),
    Unitedairlines("unitedairlines", "United Airlines", HBrandCategory.Travel, "#002244", R.drawable.hana_brand_unitedairlines, R.drawable.hana_brand_unitedairlines_color),
    Americanairlines("americanairlines", "American Airlines", HBrandCategory.Travel, "#0078d2", R.drawable.hana_brand_americanairlines, R.drawable.hana_brand_americanairlines_color),
    Aircanada("aircanada", "Air Canada", HBrandCategory.Travel, "#f01428", R.drawable.hana_brand_aircanada, R.drawable.hana_brand_aircanada_color),
    Southwestairlines("southwestairlines", "Southwest Airlines", HBrandCategory.Travel, "#304cb2", R.drawable.hana_brand_southwestairlines, R.drawable.hana_brand_southwestairlines_color),
    Ebay("ebay", "eBay", HBrandCategory.Shopping, "#e53238", R.drawable.hana_brand_ebay, R.drawable.hana_brand_ebay_color),
    Etsy("etsy", "Etsy", HBrandCategory.Shopping, "#f16521", R.drawable.hana_brand_etsy, R.drawable.hana_brand_etsy_color),
    Shopify("shopify", "Shopify", HBrandCategory.Shopping, "#7ab55c", R.drawable.hana_brand_shopify, R.drawable.hana_brand_shopify_color),
    Target("target", "Target", HBrandCategory.Shopping, "#cc0000", R.drawable.hana_brand_target, R.drawable.hana_brand_target_color),
    Aliexpress("aliexpress", "AliExpress", HBrandCategory.Shopping, "#ff4747", R.drawable.hana_brand_aliexpress, R.drawable.hana_brand_aliexpress_color),
    Vinted("vinted", "Vinted", HBrandCategory.Shopping, "#007782", R.drawable.hana_brand_vinted, R.drawable.hana_brand_vinted_color),
    Rakuten("rakuten", "Rakuten", HBrandCategory.Shopping, "#bf0000", R.drawable.hana_brand_rakuten, R.drawable.hana_brand_rakuten_color),
    Taobao("taobao", "Taobao", HBrandCategory.Shopping, "#e94f20", R.drawable.hana_brand_taobao, R.drawable.hana_brand_taobao_color),
    Zalando("zalando", "Zalando", HBrandCategory.Shopping, "#ff6900", R.drawable.hana_brand_zalando, R.drawable.hana_brand_zalando_color),
    Zelle("zelle", "Zelle", HBrandCategory.Payment, "#6d1ed4", R.drawable.hana_brand_zelle, R.drawable.hana_brand_zelle_color),
    Venmo("venmo", "Venmo", HBrandCategory.Payment, "#008cff", R.drawable.hana_brand_venmo, R.drawable.hana_brand_venmo_color),
    Cashapp("cashapp", "Cash App", HBrandCategory.Payment, "#00c244", R.drawable.hana_brand_cashapp, R.drawable.hana_brand_cashapp_color),
    Revolut("revolut", "Revolut", HBrandCategory.Payment, "#191c1f", R.drawable.hana_brand_revolut, R.drawable.hana_brand_revolut_color),
    Monzo("monzo", "Monzo", HBrandCategory.Payment, "#14233c", R.drawable.hana_brand_monzo, R.drawable.hana_brand_monzo_color),
    N26("n26", "N26", HBrandCategory.Payment, "#48ac98", R.drawable.hana_brand_n26, R.drawable.hana_brand_n26_color),
    Klarna("klarna", "Klarna", HBrandCategory.Payment, "#ffb3c7", R.drawable.hana_brand_klarna, R.drawable.hana_brand_klarna_color),
    Afterpay("afterpay", "Afterpay", HBrandCategory.Payment, "#b2fce4", R.drawable.hana_brand_afterpay, R.drawable.hana_brand_afterpay_color),
    Americanexpress("americanexpress", "American Express", HBrandCategory.Payment, "#2e77bc", R.drawable.hana_brand_americanexpress, R.drawable.hana_brand_americanexpress_color),
    Visa("visa", "Visa", HBrandCategory.Payment, "#1a1f71", R.drawable.hana_brand_visa, R.drawable.hana_brand_visa_color),
    Discover("discover", "Discover", HBrandCategory.Payment, "#ff6000", R.drawable.hana_brand_discover, R.drawable.hana_brand_discover_color),
    Jcb("jcb", "JCB", HBrandCategory.Payment, "#0b4ea2", R.drawable.hana_brand_jcb, R.drawable.hana_brand_jcb_color),
    Okta("okta", "Okta", HBrandCategory.Security, "#007dc1", R.drawable.hana_brand_okta, R.drawable.hana_brand_okta_color),
    Jaeger("jaeger", "Jaeger", HBrandCategory.Cloud, "#66cfe3", R.drawable.hana_brand_jaeger, R.drawable.hana_brand_jaeger_color),
    Linkerd("linkerd", "Linkerd", HBrandCategory.Cloud, "#2beda7", R.drawable.hana_brand_linkerd, R.drawable.hana_brand_linkerd_color),
    Crowdin("crowdin", "Crowdin", HBrandCategory.Work, "#2e3340", R.drawable.hana_brand_crowdin, R.drawable.hana_brand_crowdin_color),
    Dify("dify", "Dify", HBrandCategory.Ai, "#0033ff", R.drawable.hana_brand_dify, R.drawable.hana_brand_dify_color),
    Pydantic("pydantic", "Pydantic", HBrandCategory.Dev, "#e92063", R.drawable.hana_brand_pydantic, R.drawable.hana_brand_pydantic_color),
    Uv("uv", "uv", HBrandCategory.Dev, "#de5fe9", R.drawable.hana_brand_uv, R.drawable.hana_brand_uv_color),
    Cerebras("cerebras", "Cerebras", HBrandCategory.Ai, "#f15a24", R.drawable.hana_brand_cerebras, R.drawable.hana_brand_cerebras_color),
    Groq("groq", "Groq", HBrandCategory.Ai, "#f55036", R.drawable.hana_brand_groq, R.drawable.hana_brand_groq_color),
    Llamaindex("llamaindex", "LlamaIndex", HBrandCategory.Ai, "#000000", R.drawable.hana_brand_llamaindex, R.drawable.hana_brand_llamaindex_color),
    NaverMail("naver-mail", "네이버 메일", HBrandCategory.Naver, "03c75a", R.drawable.hana_brand_naver_mail, null),
    NaverCafe("naver-cafe", "네이버 카페", HBrandCategory.Naver, "03c75a", R.drawable.hana_brand_naver_cafe, R.drawable.hana_brand_naver_cafe_color),
    Daangn("daangn", "당근", HBrandCategory.Korea, "ff6f0f", R.drawable.hana_brand_daangn, R.drawable.hana_brand_daangn_color),
    NaverMap("naver-map", "네이버 지도", HBrandCategory.Naver, "03c75a", R.drawable.hana_brand_naver_map, R.drawable.hana_brand_naver_map_color),
    Baemin("baemin", "배민", HBrandCategory.Korea, "2ac1bc", R.drawable.hana_brand_baemin, R.drawable.hana_brand_baemin_color),
    ;

    @DrawableRes
    fun drawableRes(color: Boolean = true): Int = if (color && colorRes != null) colorRes else monoRes

    companion object {
        private val byAlias: Map<String, HBrandIconName> by lazy {
            buildMap {
                put("openai", Openai)
                put("chatgpt", Openai)
                put("gpt", Openai)
                put("오픈ai", Openai)
                put("챗gpt", Openai)
                put("chatgpt-pro", Openai)
                put("chatgpt-credits", Openai)
                put("openai-credits", Openai)
                put("anthropic", Anthropic)
                put("앤트로픽", Anthropic)
                put("claude", Claude)
                put("클로드", Claude)
                put("claude-max", Claude)
                put("claude-credits", Claude)
                put("google", Google)
                put("구글", Google)
                put("gemini", Gemini)
                put("googlegemini", Gemini)
                put("제미나이", Gemini)
                put("gemini-credits", Gemini)
                put("gemini-credits-pin", Gemini)
                put("deepseek", Deepseek)
                put("딥시크", Deepseek)
                put("xai", Xai)
                put("x-ai", Xai)
                put("grok", Grok)
                put("supergrok", Grok)
                put("meta", Meta)
                put("llama", Meta)
                put("메타", Meta)
                put("mistral", Mistral)
                put("mistralai", Mistral)
                put("le-chat", Mistral)
                put("mistral-vibe", Mistral)
                put("perplexity", Perplexity)
                put("antigravity", Antigravity)
                put("agy", Antigravity)
                put("agy-cli", Antigravity)
                put("openrouter", Openrouter)
                put("open-router", Openrouter)
                put("opencode", Opencode)
                put("opencode-go", Opencode)
                put("opencode-go2", Opencode)
                put("opencode-go3", Opencode)
                put("commandcode", Commandcode)
                put("command-code", Commandcode)
                put("commandcode2", Commandcode)
                put("commandcode3", Commandcode)
                put("kimi", Kimi)
                put("kimi-code", Kimi)
                put("moonshot", Moonshot)
                put("moonshotai", Moonshot)
                put("zhipu", Zhipu)
                put("chatglm", Zhipu)
                put("bigmodel", Zhipu)
                put("智谱", Zhipu)
                put("qwen", Qwen)
                put("tongyi", Qwen)
                put("minimax", Minimax)
                put("hailuo", Minimax)
                put("alibaba", Alibaba)
                put("alibabacloud", Alibaba)
                put("알리바바", Alibaba)
                put("bailian", Alibaba)
                put("bailian-token-plan", Alibaba)
                put("tencent", Tencent)
                put("텐센트", Tencent)
                put("stepfun", Stepfun)
                put("meituan", Meituan)
                put("메이투안", Meituan)
                put("美团", Meituan)
                put("xiaomi", Xiaomi)
                put("샤오미", Xiaomi)
                put("nvidia", Nvidia)
                put("엔비디아", Nvidia)
                put("huggingface", Huggingface)
                put("ollama", Ollama)
                put("cursor", Cursor)
                put("github-copilot", GithubCopilot)
                put("githubcopilot", GithubCopilot)
                put("copilot", GithubCopilot)
                put("hana", Hana)
                put("hana-local", Hana)
                put("하나", Hana)
                put("github", Github)
                put("깃허브", Github)
                put("discord", Discord)
                put("디스코드", Discord)
                put("notion", Notion)
                put("노션", Notion)
                put("apple", Apple)
                put("애플", Apple)
                put("kakaotalk", Kakaotalk)
                put("카카오톡", Kakaotalk)
                put("naver", Naver)
                put("네이버", Naver)
                put("gmail", Gmail)
                put("지메일", Gmail)
                put("google-calendar", GoogleCalendar)
                put("googlecalendar", GoogleCalendar)
                put("구글 캘린더", GoogleCalendar)
                put("youtube", Youtube)
                put("유튜브", Youtube)
                put("telegram", Telegram)
                put("텔레그램", Telegram)
                put("x", X)
                put("twitter", X)
                put("트위터", X)
                put("samsung", Samsung)
                put("삼성", Samsung)
                put("cloudflare", Cloudflare)
                put("클라우드플레어", Cloudflare)
                put("tailscale", Tailscale)
                put("테일스케일", Tailscale)
                put("home-assistant", HomeAssistant)
                put("homeassistant", HomeAssistant)
                put("ha", HomeAssistant)
                put("1password", OnePassword)
                put("onepassword", OnePassword)
                put("linear", Linear)
                put("zai", Zai)
                put("glm", Zai)
                put("z-ai", Zai)
                put("zhipu-glm", Zai)
                put("zdotai", Zai)
                put("meta-ai", MetaAi)
                put("metaai", MetaAi)
                put("codex", Codex)
                put("openai-codex", Codex)
                put("코덱스", Codex)
                put("claude-code", ClaudeCode)
                put("claudecode", ClaudeCode)
                put("mcp", Mcp)
                put("modelcontextprotocol", Mcp)
                put("hermes-agent", HermesAgent)
                put("hermes", HermesAgent)
                put("hermesagent", HermesAgent)
                put("nous-research", NousResearch)
                put("nousresearch", NousResearch)
                put("openclaw", Openclaw)
                put("gemma", Gemma)
                put("deepmind", Deepmind)
                put("googledeepmind", Deepmind)
                put("upstage", Upstage)
                put("solar", Upstage)
                put("업스테이지", Upstage)
                put("elevenlabs", Elevenlabs)
                put("fireworks", Fireworks)
                put("fireworksai", Fireworks)
                put("together", Together)
                put("togetherai", Together)
                put("vllm", Vllm)
                put("langchain", Langchain)
                put("lovable", Lovable)
                put("longcat", Longcat)
                put("cohere", Cohere)
                put("stability", Stability)
                put("stabilityai", Stability)
                put("bedrock", Bedrock)
                put("aws-bedrock", Bedrock)
                put("pytorch", Pytorch)
                put("microsoft", Microsoft)
                put("마이크로소프트", Microsoft)
                put("bytedance", Bytedance)
                put("바이트댄스", Bytedance)
                put("huawei", Huawei)
                put("화웨이", Huawei)
                put("hyundai", Hyundai)
                put("현대", Hyundai)
                put("twenty", Twenty)
                put("twentycrm", Twenty)
                put("aws", Aws)
                put("amazonwebservices", Aws)
                put("amazon-web-services", Aws)
                put("azure", Azure)
                put("microsoftazure", Azure)
                put("google-cloud", GoogleCloud)
                put("googlecloud", GoogleCloud)
                put("gcp", GoogleCloud)
                put("vercel", Vercel)
                put("버셀", Vercel)
                put("cloudflare-pages", CloudflarePages)
                put("cloudflarepages", CloudflarePages)
                put("cloudflare-workers", CloudflareWorkers)
                put("cloudflareworkers", CloudflareWorkers)
                put("hetzner", Hetzner)
                put("proxmox", Proxmox)
                put("pve", Proxmox)
                put("프록스목스", Proxmox)
                put("railway", Railway)
                put("supabase", Supabase)
                put("firebase", Firebase)
                put("docker", Docker)
                put("도커", Docker)
                put("kubernetes", Kubernetes)
                put("k8s", Kubernetes)
                put("terraform", Terraform)
                put("opentofu", Opentofu)
                put("nginx", Nginx)
                put("wireguard", Wireguard)
                put("grafana", Grafana)
                put("sentry", Sentry)
                put("ubuntu", Ubuntu)
                put("debian", Debian)
                put("linux", Linux)
                put("git", Git)
                put("github-actions", GithubActions)
                put("githubactions", GithubActions)
                put("gitlab", Gitlab)
                put("gitea", Gitea)
                put("npm", Npm)
                put("pnpm", Pnpm)
                put("nodejs", Nodejs)
                put("node", Nodejs)
                put("nodedotjs", Nodejs)
                put("bun", Bun)
                put("typescript", Typescript)
                put("ts", Typescript)
                put("javascript", Javascript)
                put("js", Javascript)
                put("python", Python)
                put("rust", Rust)
                put("kotlin", Kotlin)
                put("코틀린", Kotlin)
                put("swift", Swift)
                put("react", React)
                put("nextjs", Nextjs)
                put("nextdotjs", Nextjs)
                put("vite", Vite)
                put("vitest", Vitest)
                put("storybook", Storybook)
                put("eslint", Eslint)
                put("fastapi", Fastapi)
                put("sqlite", Sqlite)
                put("postgresql", Postgresql)
                put("postgres", Postgresql)
                put("redis", Redis)
                put("clickhouse", Clickhouse)
                put("android", Android)
                put("안드로이드", Android)
                put("gradle", Gradle)
                put("xcode", Xcode)
                put("fastlane", Fastlane)
                put("homebrew", Homebrew)
                put("brew", Homebrew)
                put("ffmpeg", Ffmpeg)
                put("curl", Curl)
                put("markdown", Markdown)
                put("md", Markdown)
                put("jetbrains", Jetbrains)
                put("figma", Figma)
                put("피그마", Figma)
                put("blender", Blender)
                put("jira", Jira)
                put("atlassian", Atlassian)
                put("trello", Trello)
                put("obsidian", Obsidian)
                put("google-drive", GoogleDrive)
                put("googledrive", GoogleDrive)
                put("구글 드라이브", GoogleDrive)
                put("icloud", Icloud)
                put("wikipedia", Wikipedia)
                put("위키백과", Wikipedia)
                put("namu-wiki", NamuWiki)
                put("namuwiki", NamuWiki)
                put("나무위키", NamuWiki)
                put("arxiv", Arxiv)
                put("semantic-scholar", SemanticScholar)
                put("semanticscholar", SemanticScholar)
                put("openstreetmap", Openstreetmap)
                put("osm", Openstreetmap)
                put("esri", Esri)
                put("arcgis", Esri)
                put("tomtom", Tomtom)
                put("google-maps", GoogleMaps)
                put("googlemaps", GoogleMaps)
                put("구글 지도", GoogleMaps)
                put("google-chrome", GoogleChrome)
                put("chrome", GoogleChrome)
                put("크롬", GoogleChrome)
                put("safari", Safari)
                put("사파리", Safari)
                put("google-play", GooglePlay)
                put("googleplay", GooglePlay)
                put("play-store", GooglePlay)
                put("플레이스토어", GooglePlay)
                put("app-store", AppStore)
                put("appstore", AppStore)
                put("앱스토어", AppStore)
                put("spotify", Spotify)
                put("스포티파이", Spotify)
                put("twitch", Twitch)
                put("tistory", Tistory)
                put("티스토리", Tistory)
                put("velog", Velog)
                put("벨로그", Velog)
                put("instagram", Instagram)
                put("인스타그램", Instagram)
                put("인스타", Instagram)
                put("facebook", Facebook)
                put("페이스북", Facebook)
                put("whatsapp", Whatsapp)
                put("왓츠앱", Whatsapp)
                put("wechat", Wechat)
                put("위챗", Wechat)
                put("微信", Wechat)
                put("reddit", Reddit)
                put("레딧", Reddit)
                put("bluesky", Bluesky)
                put("bsky", Bluesky)
                put("mastodon", Mastodon)
                put("stripe", Stripe)
                put("스트라이프", Stripe)
                put("paypal", Paypal)
                put("페이팔", Paypal)
                put("mastercard", Mastercard)
                put("마스터카드", Mastercard)
                put("apple-pay", ApplePay)
                put("applepay", ApplePay)
                put("애플페이", ApplePay)
                put("alipay", Alipay)
                put("알리페이", Alipay)
                put("支付宝", Alipay)
                put("wise", Wise)
                put("transferwise", Wise)
                put("booking", Booking)
                put("bookingdotcom", Booking)
                put("부킹닷컴", Booking)
                put("airbnb", Airbnb)
                put("에어비앤비", Airbnb)
                put("lufthansa", Lufthansa)
                put("루프트한자", Lufthansa)
                put("emirates", Emirates)
                put("에미레이트", Emirates)
                put("singapore-airlines", SingaporeAirlines)
                put("singaporeairlines", SingaporeAirlines)
                put("싱가포르항공", SingaporeAirlines)
                put("turkish-airlines", TurkishAirlines)
                put("turkishairlines", TurkishAirlines)
                put("터키항공", TurkishAirlines)
                put("mta", Mta)
                put("metropolitan-transportation-authority", Mta)
                put("transport-for-london", TransportForLondon)
                put("tfl", TransportForLondon)
                put("transportforlondon", TransportForLondon)
                put("dianping", Dianping)
                put("dazhongdianping", Dianping)
                put("大众点评", Dianping)
                put("smartthings", Smartthings)
                put("스마트싱스", Smartthings)
                put("google-home", GoogleHome)
                put("googlehome", GoogleHome)
                put("구글 홈", GoogleHome)
                put("esphome", Esphome)
                put("zigbee", Zigbee)
                put("mqtt", Mqtt)
                put("raspberry-pi", RaspberryPi)
                put("raspberrypi", RaspberryPi)
                put("ubiquiti", Ubiquiti)
                put("unifi", Ubiquiti)
                put("opengateway", Opengateway)
                put("open-gateway", Opengateway)
                put("sionic-ai", Opengateway)
                put("오픈게이트웨이", Opengateway)
                put("opendesign", Opendesign)
                put("open-design", Opendesign)
                put("opendesign-go", Opendesign)
                put("opendesign2", Opendesign)
                put("opendesign3", Opendesign)
                put("오픈디자인", Opendesign)
                put("kt", Kt)
                put("kt-corp", Kt)
                put("midm", Kt)
                put("mi-dm", Kt)
                put("케이티", Kt)
                put("ego-lite", EgoLite)
                put("ego", EgoLite)
                put("ego-browser", EgoLite)
                put("에고", EgoLite)
                put("citrolabs", EgoLite)
                put("aside", Aside)
                put("aside-browser", Aside)
                put("어사이드", Aside)
                put("firefox", Firefox)
                put("firefox-browser", Firefox)
                put("파이어폭스", Firefox)
                put("mozilla-firefox", Firefox)
                put("microsoft-edge", MicrosoftEdge)
                put("edge", MicrosoftEdge)
                put("엣지", MicrosoftEdge)
                put("ms-edge", MicrosoftEdge)
                put("opera", Opera)
                put("오페라", Opera)
                put("opera-gx", OperaGx)
                put("operagx", OperaGx)
                put("brave", Brave)
                put("brave-browser", Brave)
                put("브레이브", Brave)
                put("arc", Arc)
                put("arc-browser", Arc)
                put("the-browser-company", Arc)
                put("dia", Dia)
                put("dia-browser", Dia)
                put("디아", Dia)
                put("vivaldi", Vivaldi)
                put("비발디", Vivaldi)
                put("tor-browser", TorBrowser)
                put("tor", TorBrowser)
                put("토르", TorBrowser)
                put("duckduckgo", Duckduckgo)
                put("ddg", Duckduckgo)
                put("덕덕고", Duckduckgo)
                put("zen-browser", ZenBrowser)
                put("zen", ZenBrowser)
                put("librewolf", Librewolf)
                put("floorp", Floorp)
                put("mullvad", Mullvad)
                put("mullvad-browser", Mullvad)
                put("mullvad-vpn", Mullvad)
                put("chromium", Chromium)
                put("크로미움", Chromium)
                put("samsung-internet", SamsungInternet)
                put("samsung-browser", SamsungInternet)
                put("삼성 인터넷", SamsungInternet)
                put("삼성인터넷", SamsungInternet)
                put("ladybird", Ladybird)
                put("yandex", Yandex)
                put("yandex-browser", Yandex)
                put("얀덱스", Yandex)
                put("internet-explorer", InternetExplorer)
                put("ie", InternetExplorer)
                put("인터넷 익스플로러", InternetExplorer)
                put("orion", Orion)
                put("orion-browser", Orion)
                put("kagi-orion", Orion)
                put("kagi", Kagi)
                put("kagi-search", Kagi)
                put("ecosia", Ecosia)
                put("startpage", Startpage)
                put("bluetooth", Bluetooth)
                put("블루투스", Bluetooth)
                put("bt", Bluetooth)
                put("ble", Bluetooth)
                put("wifi", Wifi)
                put("wi-fi", Wifi)
                put("와이파이", Wifi)
                put("wlan", Wifi)
                put("wi-fi-alliance", Wifi)
                put("nfc", Nfc)
                put("near-field-communication", Nfc)
                put("qi", Qi)
                put("qi-charging", Qi)
                put("무선충전", Qi)
                put("airplay", Airplay)
                put("airplay-video", Airplay)
                put("에어플레이", Airplay)
                put("airplay-audio", AirplayAudio)
                put("google-cast", GoogleCast)
                put("chromecast", GoogleCast)
                put("크롬캐스트", GoogleCast)
                put("dlna", Dlna)
                put("matter", Matter)
                put("매터", Matter)
                put("csa-matter", Matter)
                put("z-wave", ZWave)
                put("zwave", ZWave)
                put("hdmi", Hdmi)
                put("homekit", Homekit)
                put("apple-home", Homekit)
                put("apple-homekit", Homekit)
                put("홈킷", Homekit)
                put("alexa", Alexa)
                put("amazon-alexa", Alexa)
                put("알렉사", Alexa)
                put("philips-hue", PhilipsHue)
                put("hue", PhilipsHue)
                put("휴", PhilipsHue)
                put("ikea", Ikea)
                put("이케아", Ikea)
                put("ifttt", Ifttt)
                put("homebridge", Homebridge)
                put("tasmota", Tasmota)
                put("shelly", Shelly)
                put("openhab", Openhab)
                put("sonos", Sonos)
                put("소노스", Sonos)
                put("threads", Threads)
                put("threads-app", Threads)
                put("스레드", Threads)
                put("soop", Soop)
                put("숲", Soop)
                put("sooplive", Soop)
                put("soop 라이브", Soop)
                put("아프리카tv 후속", Soop)
                put("아프리카tv", Soop)
                put("afreeca", Soop)
                put("afreecatv", Soop)
                put("cime", Cime)
                put("씨미", Cime)
                put("ci.me", Cime)
                put("씨미 라이브", Cime)
                put("popcon", Popcon)
                put("팝콘tv", Popcon)
                put("popkontv", Popcon)
                put("pandalive", Pandalive)
                put("판다라이브", Pandalive)
                put("pandatv", Pandalive)
                put("flextv", Flextv)
                put("플렉스tv", Flextv)
                put("flextv.co.kr", Flextv)
                put("grip", Grip)
                put("그립", Grip)
                put("그립 라이브커머스", Grip)
                put("grip.show", Grip)
                put("kakaotv", Kakaotv)
                put("카카오tv", Kakaotv)
                put("tv.kakao.com", Kakaotv)
                put("kick", Kick)
                put("킥", Kick)
                put("kick.com", Kick)
                put("tiktok", Tiktok)
                put("틱톡", Tiktok)
                put("tiktok live", Tiktok)
                put("틱톡 라이브", Tiktok)
                put("bilibili", Bilibili)
                put("빌리빌리", Bilibili)
                put("비리비리", Bilibili)
                put("niconico", Niconico)
                put("니코니코", Niconico)
                put("니코니코동화", Niconico)
                put("youtube-music", YoutubeMusic)
                put("youtubemusic", YoutubeMusic)
                put("유튜브 뮤직", YoutubeMusic)
                put("youtube-shorts", YoutubeShorts)
                put("youtubeshorts", YoutubeShorts)
                put("유튜브 쇼츠", YoutubeShorts)
                put("youtube-studio", YoutubeStudio)
                put("youtubestudio", YoutubeStudio)
                put("유튜브 스튜디오", YoutubeStudio)
                put("youtube-gaming", YoutubeGaming)
                put("youtubegaming", YoutubeGaming)
                put("유튜브 게이밍", YoutubeGaming)
                put("youtube-kids", YoutubeKids)
                put("youtubekids", YoutubeKids)
                put("유튜브 키즈", YoutubeKids)
                put("youtube-tv", YoutubeTv)
                put("youtubetv", YoutubeTv)
                put("유튜브 tv", YoutubeTv)
                put("vimeo", Vimeo)
                put("비메오", Vimeo)
                put("vimeo-livestream", VimeoLivestream)
                put("vimeolivestream", VimeoLivestream)
                put("vimeo livestream", VimeoLivestream)
                put("livestream", VimeoLivestream)
                put("dailymotion", Dailymotion)
                put("데일리모션", Dailymotion)
                put("rumble", Rumble)
                put("럼블", Rumble)
                put("floatplane", Floatplane)
                put("플로트플레인", Floatplane)
                put("picarto", Picarto)
                put("picartodottv", Picarto)
                put("피카르토", Picarto)
                put("facebook-live", FacebookLive)
                put("facebooklive", FacebookLive)
                put("페이스북 라이브", FacebookLive)
                put("crunchyroll", Crunchyroll)
                put("크런치롤", Crunchyroll)
                put("paramount-plus", ParamountPlus)
                put("paramountplus", ParamountPlus)
                put("파라마운트 플러스", ParamountPlus)
                put("파라마운트+", ParamountPlus)
                put("plex", Plex)
                put("플렉스", Plex)
                put("tubi", Tubi)
                put("투비", Tubi)
                put("itvx", Itvx)
                put("itv", Itvx)
                put("tv4play", Tv4play)
                put("tv4", Tv4play)
                put("viaplay", Viaplay)
                put("비아플레이", Viaplay)
                put("triller-tv", TrillerTv)
                put("trillertv", TrillerTv)
                put("fite", TrillerTv)
                put("google-tv", GoogleTv)
                put("googletv", GoogleTv)
                put("구글 tv", GoogleTv)
                put("steam", Steam)
                put("스팀", Steam)
                put("vlc", Vlc)
                put("vlcmediaplayer", Vlc)
                put("vlc media player", Vlc)
                put("브이엘씨", Vlc)
                put("netflix", Netflix)
                put("넷플릭스", Netflix)
                put("tving", Tving)
                put("티빙", Tving)
                put("wavve", Wavve)
                put("웨이브", Wavve)
                put("watcha", Watcha)
                put("왓챠", Watcha)
                put("weverse", Weverse)
                put("위버스", Weverse)
                put("laftel", Laftel)
                put("라프텔", Laftel)
                put("disney-plus", DisneyPlus)
                put("disneyplus", DisneyPlus)
                put("디즈니+", DisneyPlus)
                put("디즈니 플러스", DisneyPlus)
                put("prime-video", PrimeVideo)
                put("primevideo", PrimeVideo)
                put("프라임 비디오", PrimeVideo)
                put("아마존 프라임 비디오", PrimeVideo)
                put("apple-tv", AppleTv)
                put("appletv", AppleTv)
                put("애플 tv", AppleTv)
                put("melon", Melon)
                put("멜론", Melon)
                put("멜론 뮤직", Melon)
                put("apple-music", AppleMusic)
                put("applemusic", AppleMusic)
                put("애플 뮤직", AppleMusic)
                put("soundcloud", Soundcloud)
                put("사운드클라우드", Soundcloud)
                put("tidal", Tidal)
                put("타이달", Tidal)
                put("deezer", Deezer)
                put("디저", Deezer)
                put("napster", Napster)
                put("냅스터", Napster)
                put("pandora", Pandora)
                put("판도라", Pandora)
                put("lastfm", Lastfm)
                put("lastdotfm", Lastfm)
                put("last.fm", Lastfm)
                put("라스트에프엠", Lastfm)
                put("kakaopage", Kakaopage)
                put("카카오페이지", Kakaopage)
                put("kakaowebtoon", Kakaowebtoon)
                put("카카오웹툰", Kakaowebtoon)
                put("webtoon.kakao.com", Kakaowebtoon)
                put("ridi", Ridi)
                put("리디", Ridi)
                put("ridibooks", Ridi)
                put("리디북스", Ridi)
                put("millie", Millie)
                put("밀리의서재", Millie)
                put("밀리", Millie)
                put("lezhin", Lezhin)
                put("레진코믹스", Lezhin)
                put("레진", Lezhin)
                put("toptoon", Toptoon)
                put("탑툰", Toptoon)
                put("webtoon", Webtoon)
                put("네이버웹툰", Webtoon)
                put("naver-webtoon", Webtoon)
                put("네이버 웹툰", Webtoon)
                put("line-webtoon", Webtoon)
                put("samsung-pay", SamsungPay)
                put("삼성페이", SamsungPay)
                put("samsung pay", SamsungPay)
                put("lg", Lg)
                put("엘지", Lg)
                put("lg전자", Lg)
                put("lg electronics", Lg)
                put("kia", Kia)
                put("기아", Kia)
                put("기아자동차", Kia)
                put("kia motors", Kia)
                put("nexon", Nexon)
                put("넥슨", Nexon)
                put("pubg", Pubg)
                put("배틀그라운드", Pubg)
                put("pubg battlegrounds", Pubg)
                put("kakao", Kakao)
                put("카카오", Kakao)
                put("kakao corp", Kakao)
                put("korean-air", KoreanAir)
                put("대한항공", KoreanAir)
                put("korean air", KoreanAir)
                put("asiana-airlines", AsianaAirlines)
                put("아시아나항공", AsianaAirlines)
                put("asiana", AsianaAirlines)
                put("coupang", Coupang)
                put("쿠팡", Coupang)
                put("kakao-bank", KakaoBank)
                put("카카오뱅크", KakaoBank)
                put("kakao bank", KakaoBank)
                put("lg-energy-solution", LgEnergySolution)
                put("엘지에너지솔루션", LgEnergySolution)
                put("lg-ai-exaone", LgAiExaone)
                put("엑사원", LgAiExaone)
                put("exaone", LgAiExaone)
                put("lg ai research", LgAiExaone)
                put("musinsa", Musinsa)
                put("무신사", Musinsa)
                put("olive-young", OliveYoung)
                put("올리브영", OliveYoung)
                put("oliveyoung", OliveYoung)
                put("daiso", Daiso)
                put("다이소", Daiso)
                put("ダイソー", Daiso)
                put("upbit", Upbit)
                put("업비트", Upbit)
                put("kakao-t", KakaoT)
                put("카카오t", KakaoT)
                put("카카오 택시", KakaoT)
                put("daum", Daum)
                put("다음", Daum)
                put("daum pot", Daum)
                put("kakao-entertainment", KakaoEntertainment)
                put("카카오엔터테인먼트", KakaoEntertainment)
                put("kakao ent", KakaoEntertainment)
                put("kb-kookmin", KbKookmin)
                put("kb국민은행", KbKookmin)
                put("국민은행", KbKookmin)
                put("kb bank", KbKookmin)
                put("shinhan-bank", ShinhanBank)
                put("신한은행", ShinhanBank)
                put("신한", ShinhanBank)
                put("nh-bank", NhBank)
                put("농협은행", NhBank)
                put("nh농협", NhBank)
                put("농협", NhBank)
                put("korea-post", KoreaPost)
                put("우체국", KoreaPost)
                put("우정사업본부", KoreaPost)
                put("korea post", KoreaPost)
                put("hyundai-card", HyundaiCard)
                put("현대카드", HyundaiCard)
                put("bc-card", BcCard)
                put("bc카드", BcCard)
                put("비씨카드", BcCard)
                put("sk", Sk)
                put("sk그룹", Sk)
                put("에스케이", Sk)
                put("korail", Korail)
                put("코레일", Korail)
                put("한국철도공사", Korail)
                put("ktx", Korail)
                put("srt", Srt)
                put("수서고속철도", Srt)
                put("에스알", Srt)
                put("jeju-air", JejuAir)
                put("제주항공", JejuAir)
                put("tway-air", TwayAir)
                put("티웨이항공", TwayAir)
                put("티웨이", TwayAir)
                put("hanwha", Hanwha)
                put("한화", Hanwha)
                put("한화그룹", Hanwha)
                put("lotte", Lotte)
                put("롯데", Lotte)
                put("롯데그룹", Lotte)
                put("cj", Cj)
                put("씨제이", Cj)
                put("ncsoft", Ncsoft)
                put("엔씨소프트", Ncsoft)
                put("nc soft", Ncsoft)
                put("netmarble", Netmarble)
                put("넷마블", Netmarble)
                put("smilegate", Smilegate)
                put("스마일게이트", Smilegate)
                put("크로스파이어", Smilegate)
                put("pearl-abyss", PearlAbyss)
                put("펄어비스", PearlAbyss)
                put("검은사막", PearlAbyss)
                put("hybe", Hybe)
                put("하이브", Hybe)
                put("빅히트", Hybe)
                put("jyp-entertainment", JypEntertainment)
                put("jyp", JypEntertainment)
                put("제이와이피", JypEntertainment)
                put("yg-entertainment", YgEntertainment)
                put("yg", YgEntertainment)
                put("와이지", YgEntertainment)
                put("sm-entertainment", SmEntertainment)
                put("sm", SmEntertainment)
                put("에스엠", SmEntertainment)
                put("smtown", SmEntertainment)
                put("lg-uplus", LgUplus)
                put("lg유플러스", LgUplus)
                put("유플러스", LgUplus)
                put("lguplus", LgUplus)
                put("webos", Webos)
                put("웹오에스", Webos)
                put("lg webos", Webos)
                put("galaxy", Galaxy)
                put("갤럭시", Galaxy)
                put("삼성 갤럭시", Galaxy)
                put("bixby", Bixby)
                put("빅스비", Bixby)
                put("삼성 빅스비", Bixby)
                put("samsung-wallet", SamsungWallet)
                put("삼성 월렛", SamsungWallet)
                put("삼성월렛", SamsungWallet)
                put("samsung wallet", SamsungWallet)
                put("one-ui", OneUi)
                put("원유아이", OneUi)
                put("삼성 one ui", OneUi)
                put("samsung-notes", SamsungNotes)
                put("삼성 노트", SamsungNotes)
                put("삼성노트", SamsungNotes)
                put("coway", Coway)
                put("코웨이", Coway)
                put("정수기", Coway)
                put("emart", Emart)
                put("이마트", Emart)
                put("cu", Cu)
                put("씨유", Cu)
                put("cu편의점", Cu)
                put("cu convenience", Cu)
                put("gs25", Gs25)
                put("지에스25", Gs25)
                put("gs25편의점", Gs25)
                put("sk-hynix", SkHynix)
                put("sk하이닉스", SkHynix)
                put("하이닉스", SkHynix)
                put("sk hynix", SkHynix)
                put("kbank", Kbank)
                put("케이뱅크", Kbank)
                put("k bank", Kbank)
                put("hana-bank", HanaBank)
                put("하나은행", HanaBank)
                put("hana bank", HanaBank)
                put("woori-bank", WooriBank)
                put("우리은행", WooriBank)
                put("우리", WooriBank)
                put("ibk", Ibk)
                put("ibk기업은행", Ibk)
                put("기업은행", Ibk)
                put("gmarket", Gmarket)
                put("g마켓", Gmarket)
                put("지마켓", Gmarket)
                put("seven-eleven", SevenEleven)
                put("세븐일레븐", SevenEleven)
                put("7eleven", SevenEleven)
                put("seven eleven", SevenEleven)
                put("toss", Toss)
                put("토스", Toss)
                put("비바리퍼블리카", Toss)
                put("krafton", Krafton)
                put("크래프톤", Krafton)
                put("lg-gram", LgGram)
                put("lg그램", LgGram)
                put("그램", LgGram)
                put("lg gram", LgGram)
                put("skt", Skt)
                put("sk텔레콤", Skt)
                put("에스케이텔레콤", Skt)
                put("posco", Posco)
                put("포스코", Posco)
                put("posco holdings", Posco)
                put("hejhome", Hejhome)
                put("헤이홈", Hejhome)
                put("hej home", Hejhome)
                put("고퀄", Hejhome)
                put("socar", Socar)
                put("쏘카", Socar)
                put("coupang-eats", CoupangEats)
                put("쿠팡이츠", CoupangEats)
                put("genesis", Genesis)
                put("제네시스", Genesis)
                put("genesis motor", Genesis)
                put("tmap", Tmap)
                put("티맵", Tmap)
                put("t map", Tmap)
                put("wanted", Wanted)
                put("원티드", Wanted)
                put("wantedlab", Wanted)
                put("jobkorea", Jobkorea)
                put("잡코리아", Jobkorea)
                put("remember", Remember)
                put("리멤버", Remember)
                put("rememberapp", Remember)
                put("t-world", TWorld)
                put("t월드", TWorld)
                put("티월드", TWorld)
                put("tworld", TWorld)
                put("hyundai-motor", HyundaiMotor)
                put("현대자동차", HyundaiMotor)
                put("현대차", HyundaiMotor)
                put("hyundai motor company", HyundaiMotor)
                put("yeogi-eottae", YeogiEottae)
                put("여기어때", YeogiEottae)
                put("yeogieottae", YeogiEottae)
                put("kakaopay", Kakaopay)
                put("카카오페이", Kakaopay)
                put("gs", Gs)
                put("gs그룹", Gs)
                put("gs retail", Gs)
                put("sk-innovation", SkInnovation)
                put("sk이노베이션", SkInnovation)
                put("hanjin", Hanjin)
                put("한진", Hanjin)
                put("한진그룹", Hanjin)
                put("hyundai-capital", HyundaiCapital)
                put("현대캐피탈", HyundaiCapital)
                put("hyundai-marine-fire", HyundaiMarineFire)
                put("현대해상", HyundaiMarineFire)
                put("현대해상화재보험", HyundaiMarineFire)
                put("hd-hyundai", HdHyundai)
                put("hd현대", HdHyundai)
                put("samsung-fire", SamsungFire)
                put("삼성화재", SamsungFire)
                put("삼성화재해상보험", SamsungFire)
                put("samsung-tv-plus", SamsungTvPlus)
                put("삼성 tv 플러스", SamsungTvPlus)
                put("samsung tv plus", SamsungTvPlus)
                put("samsung-flow", SamsungFlow)
                put("삼성 플로우", SamsungFlow)
                put("samsung flow", SamsungFlow)
                put("samsung-medison", SamsungMedison)
                put("삼성메디슨", SamsungMedison)
                put("samsung-heavy", SamsungHeavy)
                put("삼성중공업", SamsungHeavy)
                put("lotte-wellfood", LotteWellfood)
                put("롯데웰푸드", LotteWellfood)
                put("롯데제과", LotteWellfood)
                put("lg-hellovision", LgHellovision)
                put("lg헬로비전", LgHellovision)
                put("헬로비전", LgHellovision)
                put("binggrae", Binggrae)
                put("빙그레", Binggrae)
                put("바나나맛우유", Binggrae)
                put("kia-tigers", KiaTigers)
                put("기아 타이거즈", KiaTigers)
                put("kia타이거즈", KiaTigers)
                put("class101", Class101)
                put("클래스101", Class101)
                put("lg-electronics", LgElectronics)
                put("엘지전자", LgElectronics)
                put("lge", LgElectronics)
                put("nol-universe", NolUniverse)
                put("놀유니버스", NolUniverse)
                put("야놀자", NolUniverse)
                put("yanolja", NolUniverse)
                put("nol universe", NolUniverse)
                put("naver-whale", NaverWhale)
                put("웨일", NaverWhale)
                put("whale", NaverWhale)
                put("네이버 웨일", NaverWhale)
                put("naver-band", NaverBand)
                put("밴드", NaverBand)
                put("band", NaverBand)
                put("네이버 밴드", NaverBand)
                put("naver-papago", NaverPapago)
                put("파파고", NaverPapago)
                put("papago", NaverPapago)
                put("네이버 파파고", NaverPapago)
                put("naver-mybox", NaverMybox)
                put("마이박스", NaverMybox)
                put("mybox", NaverMybox)
                put("네이버 클라우드", NaverMybox)
                put("naver-smartstore", NaverSmartstore)
                put("스마트스토어", NaverSmartstore)
                put("smartstore", NaverSmartstore)
                put("네이버 스마트스토어", NaverSmartstore)
                put("naver-cloud", NaverCloud)
                put("ncloud", NaverCloud)
                put("naver cloud", NaverCloud)
                put("naver-works", NaverWorks)
                put("네이버웍스", NaverWorks)
                put("naver works", NaverWorks)
                put("works", NaverWorks)
                put("naver-membership", NaverMembership)
                put("플러스 멤버십", NaverMembership)
                put("멤버십", NaverMembership)
                put("naver membership", NaverMembership)
                put("naver-pay", NaverPay)
                put("네이버페이", NaverPay)
                put("npay", NaverPay)
                put("naver pay", NaverPay)
                put("naver-stock", NaverStock)
                put("네이버 증권", NaverStock)
                put("naver finance", NaverStock)
                put("stock", NaverStock)
                put("naver-kin", NaverKin)
                put("지식인", NaverKin)
                put("kin", NaverKin)
                put("네이버 지식in", NaverKin)
                put("naver-tv", NaverTv)
                put("네이버티비", NaverTv)
                put("naver tv", NaverTv)
                put("navertv", NaverTv)
                put("naver-blog", NaverBlog)
                put("네이버 블로그", NaverBlog)
                put("blog", NaverBlog)
                put("naver blog", NaverBlog)
                put("chzzk", Chzzk)
                put("치지직", Chzzk)
                put("zepeto", Zepeto)
                put("제페토", Zepeto)
                put("snow", Snow)
                put("스노우", Snow)
                put("snow camera", Snow)
                put("clova", Clova)
                put("클로바", Clova)
                put("hyperclova-x", HyperclovaX)
                put("하이퍼클로바x", HyperclovaX)
                put("hyperclova x", HyperclovaX)
                put("vibe", Vibe)
                put("네이버 바이브", Vibe)
                put("naver vibe", Vibe)
                put("line", Line)
                put("라인", Line)
                put("langgraph", Langgraph)
                put("crewai", Crewai)
                put("replicate", Replicate)
                put("modal", Modal)
                put("n8n", N8n)
                put("zapier", Zapier)
                put("make", Make)
                put("airtable", Airtable)
                put("에어테이블", Airtable)
                put("asana", Asana)
                put("아사나", Asana)
                put("todoist", Todoist)
                put("투두이스트", Todoist)
                put("ticktick", Ticktick)
                put("clickup", Clickup)
                put("zoom", Zoom)
                put("줌", Zoom)
                put("dropbox", Dropbox)
                put("드롭박스", Dropbox)
                put("box", Box)
                put("evernote", Evernote)
                put("에버노트", Evernote)
                put("miro", Miro)
                put("excalidraw", Excalidraw)
                put("엑스칼리드로", Excalidraw)
                put("stackoverflow", Stackoverflow)
                put("stackexchange", Stackexchange)
                put("devdotto", Devdotto)
                put("hashnode", Hashnode)
                put("codesandbox", Codesandbox)
                put("replit", Replit)
                put("레플릿", Replit)
                put("kaggle", Kaggle)
                put("캐글", Kaggle)
                put("leetcode", Leetcode)
                put("hackerrank", Hackerrank)
                put("databricks", Databricks)
                put("데이터브릭스", Databricks)
                put("snowflake", Snowflake)
                put("스노우플레이크", Snowflake)
                put("apacheairflow", Apacheairflow)
                put("apachekafka", Apachekafka)
                put("apacheflink", Apacheflink)
                put("duckdb", Duckdb)
                put("mongodb", Mongodb)
                put("몽고db", Mongodb)
                put("mariadb", Mariadb)
                put("마리아db", Mariadb)
                put("mysql", Mysql)
                put("마이sql", Mysql)
                put("elasticsearch", Elasticsearch)
                put("opensearch", Opensearch)
                put("meilisearch", Meilisearch)
                put("neo4j", Neo4j)
                put("influxdb", Influxdb)
                put("prometheus", Prometheus)
                put("프로메테우스", Prometheus)
                put("opentelemetry", Opentelemetry)
                put("ansible", Ansible)
                put("앤서블", Ansible)
                put("puppet", Puppet)
                put("chef", Chef)
                put("pulumi", Pulumi)
                put("packer", Packer)
                put("nomad", Nomad)
                put("consul", Consul)
                put("vault", Vault)
                put("caddy", Caddy)
                put("캐디", Caddy)
                put("portainer", Portainer)
                put("rancher", Rancher)
                put("k3s", K3s)
                put("argo", Argo)
                put("helm", Helm)
                put("flux", Flux)
                put("redhat", Redhat)
                put("fedora", Fedora)
                put("opensuse", Opensuse)
                put("archlinux", Archlinux)
                put("nixos", Nixos)
                put("freebsd", Freebsd)
                put("openbsd", Openbsd)
                put("digitalocean", Digitalocean)
                put("디지털오션", Digitalocean)
                put("vultr", Vultr)
                put("벌처", Vultr)
                put("scaleway", Scaleway)
                put("akamai", Akamai)
                put("fastly", Fastly)
                put("bunnydotnet", Bunnydotnet)
                put("flydotio", Flydotio)
                put("render", Render)
                put("netlify", Netlify)
                put("넷리파이", Netlify)
                put("deno", Deno)
                put("turborepo", Turborepo)
                put("biome", Biome)
                put("oxc", Oxc)
                put("rolldown", Rolldown)
                put("cypress", Cypress)
                put("selenium", Selenium)
                put("postman", Postman)
                put("포스트맨", Postman)
                put("insomnia", Insomnia)
                put("hoppscotch", Hoppscotch)
                put("bruno", Bruno)
                put("swagger", Swagger)
                put("gitkraken", Gitkraken)
                put("sourcetree", Sourcetree)
                put("bitbucket", Bitbucket)
                put("비트버킷", Bitbucket)
                put("sourcehut", Sourcehut)
                put("codeberg", Codeberg)
                put("gerrit", Gerrit)
                put("jenkins", Jenkins)
                put("젠킨스", Jenkins)
                put("circleci", Circleci)
                put("buildkite", Buildkite)
                put("travisci", Travisci)
                put("zerotier", Zerotier)
                put("openvpn", Openvpn)
                put("pfsense", Pfsense)
                put("opnsense", Opnsense)
                put("adguard", Adguard)
                put("pihole", Pihole)
                put("frigate", Frigate)
                put("immich", Immich)
                put("이미치", Immich)
                put("paperlessngx", Paperlessngx)
                put("nextcloud", Nextcloud)
                put("넥스트클라우드", Nextcloud)
                put("syncthing", Syncthing)
                put("싱크띵", Syncthing)
                put("synology", Synology)
                put("시놀로지", Synology)
                put("truenas", Truenas)
                put("unraid", Unraid)
                put("tplink", Tplink)
                put("티피링크", Tplink)
                put("tp-link", Tplink)
                put("ring", Ring)
                put("garmin", Garmin)
                put("가민", Garmin)
                put("fitbit", Fitbit)
                put("핏빗", Fitbit)
                put("bitwarden", Bitwarden)
                put("비트워든", Bitwarden)
                put("proton", Proton)
                put("프로톤", Proton)
                put("protonmail", Protonmail)
                put("프로톤메일", Protonmail)
                put("protonvpn", Protonvpn)
                put("프로톤vpn", Protonvpn)
                put("signal", Signal)
                put("시그널", Signal)
                put("element", Element)
                put("matrix", Matrix)
                put("simplelogin", Simplelogin)
                put("passbolt", Passbolt)
                put("authentik", Authentik)
                put("keycloak", Keycloak)
                put("authelia", Authelia)
                put("letsencrypt", Letsencrypt)
                put("trivy", Trivy)
                put("snyk", Snyk)
                put("dependabot", Dependabot)
                put("socket", Socket)
                put("strava", Strava)
                put("alltrails", Alltrails)
                put("komoot", Komoot)
                put("geocaching", Geocaching)
                put("waze", Waze)
                put("웨이즈", Waze)
                put("here", Here)
                put("uber", Uber)
                put("우버", Uber)
                put("lyft", Lyft)
                put("리프트", Lyft)
                put("grab", Grab)
                put("그랩", Grab)
                put("tripdotcom", Tripdotcom)
                put("트립닷컴", Tripdotcom)
                put("trip.com", Tripdotcom)
                put("tripadvisor", Tripadvisor)
                put("트립어드바이저", Tripadvisor)
                put("expedia", Expedia)
                put("익스피디아", Expedia)
                put("trivago", Trivago)
                put("klook", Klook)
                put("클룩", Klook)
                put("flightaware", Flightaware)
                put("deutschebahn", Deutschebahn)
                put("sncf", Sncf)
                put("ryanair", Ryanair)
                put("easyjet", Easyjet)
                put("qatarairways", Qatarairways)
                put("카타르항공", Qatarairways)
                put("qantas", Qantas)
                put("콴타스", Qantas)
                put("delta", Delta)
                put("델타항공", Delta)
                put("unitedairlines", Unitedairlines)
                put("유나이티드항공", Unitedairlines)
                put("americanairlines", Americanairlines)
                put("아메리칸항공", Americanairlines)
                put("aircanada", Aircanada)
                put("에어캐나다", Aircanada)
                put("southwestairlines", Southwestairlines)
                put("ebay", Ebay)
                put("이베이", Ebay)
                put("etsy", Etsy)
                put("엣시", Etsy)
                put("shopify", Shopify)
                put("쇼피파이", Shopify)
                put("target", Target)
                put("aliexpress", Aliexpress)
                put("알리익스프레스", Aliexpress)
                put("vinted", Vinted)
                put("rakuten", Rakuten)
                put("라쿠텐", Rakuten)
                put("taobao", Taobao)
                put("타오바오", Taobao)
                put("zalando", Zalando)
                put("zelle", Zelle)
                put("venmo", Venmo)
                put("cashapp", Cashapp)
                put("revolut", Revolut)
                put("레볼루트", Revolut)
                put("monzo", Monzo)
                put("n26", N26)
                put("klarna", Klarna)
                put("클라르나", Klarna)
                put("afterpay", Afterpay)
                put("americanexpress", Americanexpress)
                put("아멕스", Americanexpress)
                put("amex", Americanexpress)
                put("visa", Visa)
                put("비자", Visa)
                put("discover", Discover)
                put("jcb", Jcb)
                put("okta", Okta)
                put("옥타", Okta)
                put("jaeger", Jaeger)
                put("linkerd", Linkerd)
                put("crowdin", Crowdin)
                put("크라우딘", Crowdin)
                put("dify", Dify)
                put("pydantic", Pydantic)
                put("uv", Uv)
                put("cerebras", Cerebras)
                put("세레브라스", Cerebras)
                put("groq", Groq)
                put("그록추론", Groq)
                put("llamaindex", Llamaindex)
                put("라마인덱스", Llamaindex)
                put("naver-mail", NaverMail)
                put("naver mail", NaverMail)
                put("네이버메일", NaverMail)
                put("naver-cafe", NaverCafe)
                put("naver cafe", NaverCafe)
                put("네이버카페", NaverCafe)
                put("daangn", Daangn)
                put("karrot", Daangn)
                put("당근마켓", Daangn)
                put("naver-map", NaverMap)
                put("naver map", NaverMap)
                put("네이버지도", NaverMap)
                put("baemin", Baemin)
                put("배달의민족", Baemin)
                put("baedal minjok", Baemin)
            }
        }

        fun resolve(query: String): HBrandIconName? = byAlias[query.trim().lowercase()]
    }
}
