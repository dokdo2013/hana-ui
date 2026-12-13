# Brand review (2026-12-12)

## 방법

- 업스트림 최신판: `npm view`로 simple-icons 16.40.0(2026-12-06 게시), @lobehub/icons-static-svg 1.107.0(2026-11-30 게시)이 최신임을 확인. 지금 판과 같아 판은 올리지 않음. `node scripts/vendor-icons.mjs`로 다시 들여와 기존 48개 SVG가 바뀌지 않음을 확인.
- 공식 사이트: 브랜드마다 홈페이지를 받아 응답·제목·아이콘을 업스트림 마크와 나란히 놓고 비교(claude.ai·x.ai는 봇 차단 403, about.meta.com 400).
- 모양: 모든 마크를 그려(qlmanage + ImageMagick trim) 칸 안 크기·가운데·가로세로 비율을 쟀습니다. 24칸에서 작거나 치우친 마크는 brands.json `box`로 그림 경계에 맞춘 정사각 칸을 주고(빌드가 같은 여백을 넣음), 가로로 긴 워드마크만 있는 새 브랜드는 넣지 않았습니다.

## 기존 48개

- openai (OpenAI): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: lobehub 1.107.0 openai, https://openai.com 200
- anthropic (Anthropic): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 anthropic, Simple Icons 원본 https://www.anthropic.com, https://www.anthropic.com 200
- claude (Claude): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 claude, Simple Icons 원본 https://claude.ai, https://claude.ai 403
- google (Google): 로고 바뀜(유지). Google은 2025년 G를 그라디언트로 바꿨지만 CC0·MIT 최신판(Simple Icons 16.40.0, lobehub 1.107.0 google-color)은 아직 4색 G이고, 공식 그라디언트 G의 SVG를 받을 곳을 찾지 못해 4색 G를 둡니다. 단색은 모양이 같아 영향 없음. 근거: simple-icons 16.40.0 google, lobehub 1.107.0 google-color, Simple Icons 원본 https://partnermarketinghub.withgoogle.com, https://www.google.com 200
- gemini (Google Gemini): 색 바뀜. lobehub gemini-color가 2025 새 별(파랑·빨강·노랑·초록 그라디언트)입니다. 대표 색 hex를 옛 보라(#8E75B2)에서 새 파랑(#3186FF)으로 고침. 근거: simple-icons 16.40.0 googlegemini, lobehub 1.107.0 gemini-color, Simple Icons 원본 https://gemini.google.com, https://gemini.google.com 200
- deepseek (DeepSeek): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 deepseek, Simple Icons 원본 https://www.deepseek.com, https://www.deepseek.com 200
- xai (xAI): 칸 맞춤. 원본 그림이 24칸의 92%라 다른 마크보다 작게 보여 box(그림 경계 정사각)를 지정. 근거: lobehub 1.107.0 xai, https://x.ai 403
- grok (Grok): 유지. lobehub grok이 지금 마크(원과 사선, 2025). 포털이 쓰는 SuperGrok을 별칭에 더함. 근거: lobehub 1.107.0 grok, https://grok.com 200
- meta (Meta): 유지. Meta AI는 다른 마크라 meta-ai로 따로 더함. 근거: simple-icons 16.40.0 meta, lobehub 1.107.0 meta-color, Simple Icons 원본 https://www.meta.com, https://about.meta.com 400
- mistral (Mistral AI): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 mistralai, lobehub 1.107.0 mistral-color, Simple Icons 원본 https://chat.mistral.ai, https://mistral.ai 200
- perplexity (Perplexity): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 perplexity, Simple Icons 원본 https://www.perplexity.ai, https://www.perplexity.ai 200
- antigravity (Google Antigravity): 이름 바뀜. 정식 이름이 Google Antigravity(antigravity.google 제목). 이름 antigravity는 그대로, title만 고침. 다크 배경 변형이 mask·filter를 써서 Android·iOS 컬러는 단색으로 대신함(기존과 같음). 근거: lobehub 1.107.0 antigravity, lobehub 1.107.0 antigravity-color, https://antigravity.google 200
- openrouter (OpenRouter): 로고 바뀜(2026-12-12 재검토로 교체). 아래 "우리 공급사 보강" 참고.
- opencode (OpenCode): 유지. 포털 공급사 id opencode-go를 별칭에 더함. 근거: simple-icons 16.40.0 opencode, Simple Icons 원본 https://github.com/anomalyco/opencode/blob/1251a870cb384543c150c4a72fb101b55eec971b/packages/identity/mark.svg, https://opencode.ai 200
- commandcode (Command Code): 색 더함(2026-12-12). 아래 "우리 공급사 보강" 참고.
- kimi (Kimi): 유지. Simple Icons 원본이 Moonshot Branding Guide의 지금 K 마크, 컬러는 lobehub kimi-color(검정 K와 파란 점). 근거: simple-icons 16.40.0 kimi, lobehub 1.107.0 kimi-color, Simple Icons 원본 https://moonshotai.github.io/Branding-Guide, https://www.kimi.com 200
- moonshot (Moonshot AI): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 moonshotai, Simple Icons 원본 https://www.moonshot.cn, https://www.moonshot.ai 200
- zhipu (Zhipu AI): 이름 바뀜. 회사 사이트 zhipuai.cn 제목이 Z.ai. 새 이름 zai(Z.ai, Simple Icons zdotai, 원본 z-cdn.chatglm.cn 공식 로고)를 더하고 glm·z-ai·zai 별칭을 zai로 옮김. zhipu는 옛 마크로 남겨 이미 쓴 곳이 깨지지 않게 함(title Zhipu AI). 근거: lobehub 1.107.0 zhipu, lobehub 1.107.0 zhipu-color, https://www.zhipuai.cn 200
- qwen (Qwen): 유지. Simple Icons 이름 표기는 QWen이지만 공식 표기 Qwen을 씀. 근거: simple-icons 16.40.0 qwen, Simple Icons 원본 https://qwen.ai, https://qwen.ai 200
- minimax (MiniMax): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: lobehub 1.107.0 minimax, lobehub 1.107.0 minimax-color, https://www.minimax.io 200
- alibaba (Alibaba): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: lobehub 1.107.0 alibaba, lobehub 1.107.0 alibaba-color, https://www.alibabagroup.com 200
- tencent (Tencent): 칸 맞춤. 원본 그림이 위로 0.5 치우치고 작아 box를 지정. 근거: lobehub 1.107.0 tencent, lobehub 1.107.0 tencent-color, https://www.tencent.com 200
- stepfun (StepFun): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: lobehub 1.107.0 stepfun, lobehub 1.107.0 stepfun-color, https://www.stepfun.com 200
- meituan (Meituan): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 meituan, Simple Icons 원본 https://www.meituan.com/media, https://www.meituan.com 200
- xiaomi (Xiaomi): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 xiaomi, Simple Icons 원본 https://www.mi.com/global, https://www.mi.com/global 200
- nvidia (NVIDIA): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 nvidia, Simple Icons 원본 https://www.nvidia.com/en-us, https://www.nvidia.com 200
- huggingface (Hugging Face): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 huggingface, lobehub 1.107.0 huggingface-color, Simple Icons 원본 https://huggingface.co/brand, https://huggingface.co 200
- ollama (Ollama): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 ollama, Simple Icons 원본 https://github.com/ollama/ollama/issues/2152#issuecomment-1905286922, https://ollama.com 200
- cursor (Cursor): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 cursor, Simple Icons 원본 https://cursor.com/brand, https://cursor.com 200
- github-copilot (GitHub Copilot): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 githubcopilot, Simple Icons 원본 https://primer.style/foundations/icons/copilot-24, https://github.com/features/copilot 200
- hana (Hana): 유지. 자체 마크(Hana 프로젝트 원본). 근거: hana hana-mark-mono
- github (GitHub): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 github, Simple Icons 원본 https://github.com/logos, https://github.com 200
- discord (Discord): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 discord, Simple Icons 원본 https://discord.com/branding, https://discord.com 200
- notion (Notion): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 notion, Simple Icons 원본 https://www.notion.so, https://www.notion.com 200
- apple (Apple): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 apple, Simple Icons 원본 https://www.apple.com, https://www.apple.com 200
- kakaotalk (KakaoTalk): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 kakaotalk, Simple Icons 원본 https://commons.wikimedia.org/wiki/File:KakaoTalk_logo.svg, https://www.kakaocorp.com/page/service/service/KakaoTalk 200
- naver (NAVER): 이름 표기. 공식 표기 NAVER로 title을 고침. 근거: simple-icons 16.40.0 naver, Simple Icons 원본 https://developers.naver.com/docs/login/bi/bi.md, https://www.naver.com 200
- gmail (Gmail): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 gmail, Simple Icons 원본 https://fonts.gstatic.com/s/i/productlogos/gmail_2020q4/v8/192px.svg, https://mail.google.com 200
- google-calendar (Google Calendar): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 googlecalendar, Simple Icons 원본 https://fonts.gstatic.com/s/i/productlogos/calendar_2020q4/v8/192px.svg, https://calendar.google.com 200
- youtube (YouTube): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 youtube, Simple Icons 원본 https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors, https://www.youtube.com 200
- telegram (Telegram): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 telegram, Simple Icons 원본 https://telegram.org/tour/screenshots, https://telegram.org 200
- x (X): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 x, Simple Icons 원본 https://x.com, https://x.com 200
- samsung (Samsung): 유지(워드마크). 가로로 긴 워드마크뿐(가로세로 비율 0.15)이고 심볼 마크가 없음. 이미 있던 이름이라 빼지 않고 남김. 새로 더하는 워드마크 브랜드는 넣지 않음. 근거: simple-icons 16.40.0 samsung, Simple Icons 원본 https://www.samsung.com/us/about-us/brand-identity/logo/, https://www.samsung.com 200
- cloudflare (Cloudflare): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 cloudflare, Simple Icons 원본 https://www.cloudflare.com/logo/, https://www.cloudflare.com 200
- tailscale (Tailscale): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 tailscale, Simple Icons 원본 https://tailscale.com/press, https://tailscale.com 200
- home-assistant (Home Assistant): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 homeassistant, Simple Icons 원본 https://github.com/home-assistant/assets/blob/0f69676da79c3881e7dfca6d6c0a5739f88273d8/logo/home-assistant-logo.zip, https://www.home-assistant.io 200
- 1password (1Password): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 1password, Simple Icons 원본 https://1password.com/press, https://1password.com 200
- linear (Linear): 유지. 업스트림 최신판과 같은 마크, 이름·색 바뀐 것 없음. 근거: simple-icons 16.40.0 linear, Simple Icons 원본 https://linear.app, https://linear.app 200

## 더한 것 136개

출처는 brands.json의 mono·color에 있습니다(Simple Icons CC0 또는 lobehub MIT). 칸 맞춤(box)을 준 것: hermes-agent, nous-research, openclaw, fireworks, together, vllm, longcat, cohere, stability, bedrock, microsoft, bytedance, aws.

- zai (Z.ai, AI): simple-icons zdotai + 공식 색 #2D2D2D
- meta-ai (Meta AI, AI): simple-icons metaai + lobehub metaai-color
- codex (Codex, AI): lobehub codex + lobehub codex-color
- claude-code (Claude Code, AI): simple-icons claudecode + lobehub claudecode-color
- mcp (Model Context Protocol, AI): simple-icons modelcontextprotocol + 공식 색 #000000
- hermes-agent (Hermes Agent, AI): lobehub hermesagent (공식 색 정보 없음, 단색만)
- nous-research (Nous Research, AI): lobehub nousresearch (공식 색 정보 없음, 단색만)
- openclaw (OpenClaw, AI): lobehub openclaw + lobehub openclaw-color
- gemma (Gemma, AI): lobehub gemma + lobehub gemma-color
- deepmind (Google DeepMind, AI): lobehub deepmind + lobehub deepmind-color
- upstage (Upstage, AI): lobehub upstage + lobehub upstage-color
- elevenlabs (ElevenLabs, AI): simple-icons elevenlabs + 공식 색 #000000
- fireworks (Fireworks AI, AI): lobehub fireworks + lobehub fireworks-color
- together (Together AI, AI): lobehub together + lobehub together-color
- vllm (vLLM, AI): lobehub vllm + lobehub vllm-color
- langchain (LangChain, AI): simple-icons langchain + 공식 색 #7FC8FF
- lovable (Lovable, AI): lobehub lovable + lobehub lovable-color
- longcat (LongCat, AI): lobehub longcat + lobehub longcat-color
- cohere (Cohere, AI): lobehub cohere + lobehub cohere-color
- stability (Stability AI, AI): lobehub stability + lobehub stability-color
- bedrock (Amazon Bedrock, AI): lobehub bedrock + lobehub bedrock-color
- pytorch (PyTorch, AI): simple-icons pytorch + 공식 색 #EE4C2C
- microsoft (Microsoft, 회사·플랫폼): lobehub microsoft + lobehub microsoft-color
- bytedance (ByteDance, 회사·플랫폼): lobehub bytedance + lobehub bytedance-color
- huawei (Huawei, 회사·플랫폼): simple-icons huawei + 공식 색 #FF0000
- hyundai (Hyundai, 회사·플랫폼): simple-icons hyundai + 공식 색 #002C5E
- twenty (Twenty, 업무·생산성): simple-icons twenty + 공식 색 #000000
- aws (AWS, 클라우드·인프라): lobehub aws + lobehub aws-color
- azure (Microsoft Azure, 클라우드·인프라): lobehub azure + lobehub azure-color
- google-cloud (Google Cloud, 클라우드·인프라): simple-icons googlecloud + lobehub googlecloud-color
- vercel (Vercel, 클라우드·인프라): simple-icons vercel + 공식 색 #000000
- cloudflare-pages (Cloudflare Pages, 클라우드·인프라): simple-icons cloudflarepages + 공식 색 #F38020
- cloudflare-workers (Cloudflare Workers, 클라우드·인프라): simple-icons cloudflareworkers + 공식 색 #F38020
- hetzner (Hetzner, 클라우드·인프라): simple-icons hetzner + 공식 색 #D50C2D
- proxmox (Proxmox, 클라우드·인프라): simple-icons proxmox + 공식 색 #E57000
- railway (Railway, 클라우드·인프라): simple-icons railway + 공식 색 #0B0D0E
- supabase (Supabase, 클라우드·인프라): simple-icons supabase + 공식 색 #3FCF8E
- firebase (Firebase, 클라우드·인프라): simple-icons firebase + 공식 색 #DD2C00
- docker (Docker, 클라우드·인프라): simple-icons docker + 공식 색 #6172FF
- kubernetes (Kubernetes, 클라우드·인프라): simple-icons kubernetes + 공식 색 #326CE5
- terraform (Terraform, 클라우드·인프라): simple-icons terraform + 공식 색 #844FBA
- opentofu (OpenTofu, 클라우드·인프라): simple-icons opentofu + 공식 색 #FFDA18
- nginx (NGINX, 클라우드·인프라): simple-icons nginx + 공식 색 #009639
- wireguard (WireGuard, 클라우드·인프라): simple-icons wireguard + 공식 색 #88171A
- grafana (Grafana, 클라우드·인프라): simple-icons grafana + 공식 색 #F46800
- sentry (Sentry, 클라우드·인프라): simple-icons sentry + 공식 색 #362D59
- ubuntu (Ubuntu, 클라우드·인프라): simple-icons ubuntu + 공식 색 #E95420
- debian (Debian, 클라우드·인프라): simple-icons debian + 공식 색 #A81D33
- linux (Linux, 클라우드·인프라): simple-icons linux + 공식 색 #FCC624
- git (Git, 개발): simple-icons git + 공식 색 #F03C2E
- github-actions (GitHub Actions, 개발): simple-icons githubactions + 공식 색 #2088FF
- gitlab (GitLab, 개발): simple-icons gitlab + 공식 색 #FC6D26
- gitea (Gitea, 개발): simple-icons gitea + 공식 색 #609926
- npm (npm, 개발): simple-icons npm + 공식 색 #CB3837
- pnpm (pnpm, 개발): simple-icons pnpm + 공식 색 #F69220
- nodejs (Node.js, 개발): simple-icons nodedotjs + 공식 색 #5FA04E
- bun (Bun, 개발): simple-icons bun + 공식 색 #000000
- typescript (TypeScript, 개발): simple-icons typescript + 공식 색 #3178C6
- javascript (JavaScript, 개발): simple-icons javascript + 공식 색 #F7DF1E
- python (Python, 개발): simple-icons python + 공식 색 #3776AB
- rust (Rust, 개발): simple-icons rust + 공식 색 #000000
- kotlin (Kotlin, 개발): simple-icons kotlin + 공식 색 #7F52FF
- swift (Swift, 개발): simple-icons swift + 공식 색 #F05138
- react (React, 개발): simple-icons react + 공식 색 #61DAFB
- nextjs (Next.js, 개발): simple-icons nextdotjs + 공식 색 #000000
- vite (Vite, 개발): simple-icons vite + 공식 색 #9135FF
- vitest (Vitest, 개발): simple-icons vitest + 공식 색 #00FF74
- storybook (Storybook, 개발): simple-icons storybook + 공식 색 #FF4785
- eslint (ESLint, 개발): simple-icons eslint + 공식 색 #4B32C3
- fastapi (FastAPI, 개발): simple-icons fastapi + 공식 색 #009688
- sqlite (SQLite, 개발): simple-icons sqlite + 공식 색 #003B57
- postgresql (PostgreSQL, 개발): simple-icons postgresql + 공식 색 #4169E1
- redis (Redis, 개발): simple-icons redis + 공식 색 #FF4438
- clickhouse (ClickHouse, 개발): simple-icons clickhouse + 공식 색 #FFCC01
- android (Android, 개발): simple-icons android + 공식 색 #3DDC84
- gradle (Gradle, 개발): simple-icons gradle + 공식 색 #02303A
- xcode (Xcode, 개발): simple-icons xcode + 공식 색 #147EFB
- fastlane (fastlane, 개발): simple-icons fastlane + 공식 색 #00F200
- homebrew (Homebrew, 개발): simple-icons homebrew + 공식 색 #FBB040
- ffmpeg (FFmpeg, 개발): simple-icons ffmpeg + 공식 색 #007808
- curl (curl, 개발): simple-icons curl + 공식 색 #073551
- markdown (Markdown, 개발): simple-icons markdown + 공식 색 #000000
- jetbrains (JetBrains, 개발): simple-icons jetbrains + 공식 색 #000000
- figma (Figma, 개발): simple-icons figma + 공식 색 #F24E1E
- blender (Blender, 개발): simple-icons blender + 공식 색 #E87D0D
- jira (Jira, 업무·생산성): simple-icons jira + 공식 색 #0052CC
- atlassian (Atlassian, 업무·생산성): simple-icons atlassian + 공식 색 #0052CC
- trello (Trello, 업무·생산성): simple-icons trello + 공식 색 #0052CC
- obsidian (Obsidian, 업무·생산성): simple-icons obsidian + 공식 색 #7C3AED
- google-drive (Google Drive, 업무·생산성): simple-icons googledrive + 공식 색 #4285F4
- icloud (iCloud, 업무·생산성): simple-icons icloud + 공식 색 #3693F3
- wikipedia (Wikipedia, 미디어·정보): simple-icons wikipedia + 공식 색 #000000
- namu-wiki (Namu Wiki, 미디어·정보): simple-icons namuwiki + 공식 색 #008275
- arxiv (arXiv, 미디어·정보): simple-icons arxiv + 공식 색 #B31B1B
- semantic-scholar (Semantic Scholar, 미디어·정보): simple-icons semanticscholar + 공식 색 #1857B6
- openstreetmap (OpenStreetMap, 미디어·정보): simple-icons openstreetmap + 공식 색 #7EBC6F
- esri (Esri, 미디어·정보): simple-icons esri + 공식 색 #000000
- tomtom (TomTom, 미디어·정보): simple-icons tomtom + 공식 색 #DF1B12
- google-maps (Google Maps, 미디어·정보): simple-icons googlemaps + 공식 색 #4285F4
- google-chrome (Google Chrome, 미디어·정보): simple-icons googlechrome + 공식 색 #4285F4
- safari (Safari, 미디어·정보): simple-icons safari + 공식 색 #006CFF
- google-play (Google Play, 미디어·정보): simple-icons googleplay + 공식 색 #414141
- app-store (App Store, 미디어·정보): simple-icons appstore + 공식 색 #0D96F6
- spotify (Spotify, 미디어·정보): simple-icons spotify + 공식 색 #1ED760
- twitch (Twitch, 미디어·정보): simple-icons twitch + 공식 색 #9146FF
- tistory (Tistory, 한국 서비스): simple-icons tistory + 공식 색 #000000
- velog (velog, 한국 서비스): simple-icons velog + 공식 색 #20C997
- instagram (Instagram, 메신저·SNS): simple-icons instagram + 공식 색 #FF0069
- facebook (Facebook, 메신저·SNS): simple-icons facebook + 공식 색 #0866FF
- whatsapp (WhatsApp, 메신저·SNS): simple-icons whatsapp + 공식 색 #25D366
- wechat (WeChat, 메신저·SNS): simple-icons wechat + 공식 색 #07C160
- reddit (Reddit, 메신저·SNS): simple-icons reddit + 공식 색 #FF4500
- bluesky (Bluesky, 메신저·SNS): simple-icons bluesky + 공식 색 #1185FE
- mastodon (Mastodon, 메신저·SNS): simple-icons mastodon + 공식 색 #6364FF
- stripe (Stripe, 결제·금융): simple-icons stripe + 공식 색 #635BFF
- paypal (PayPal, 결제·금융): simple-icons paypal + 공식 색 #002991
- mastercard (Mastercard, 결제·금융): simple-icons mastercard + 공식 색 #EB001B
- apple-pay (Apple Pay, 결제·금융): simple-icons applepay + 공식 색 #000000
- alipay (Alipay, 결제·금융): simple-icons alipay + 공식 색 #1677FF
- wise (Wise, 결제·금융): simple-icons wise + 공식 색 #9FE870
- booking (Booking.com, 여행·교통): simple-icons bookingdotcom + 공식 색 #003A9A
- airbnb (Airbnb, 여행·교통): simple-icons airbnb + 공식 색 #FF5A5F
- lufthansa (Lufthansa, 여행·교통): simple-icons lufthansa + 공식 색 #05164D
- emirates (Emirates, 여행·교통): simple-icons emirates + 공식 색 #D71921
- singapore-airlines (Singapore Airlines, 여행·교통): simple-icons singaporeairlines + 공식 색 #F99F1C
- turkish-airlines (Turkish Airlines, 여행·교통): simple-icons turkishairlines + 공식 색 #C70A0C
- mta (MTA, 여행·교통): simple-icons mta + 공식 색 #0039A6
- transport-for-london (Transport for London, 여행·교통): simple-icons transportforlondon + 공식 색 #113B92
- dianping (Dianping, 여행·교통): simple-icons dazhongdianping + 공식 색 #FF6633
- smartthings (SmartThings, 집·기기): simple-icons smartthings + 공식 색 #15BFFF
- google-home (Google Home, 집·기기): simple-icons googlehome + 공식 색 #4285F4
- esphome (ESPHome, 집·기기): simple-icons esphome + 공식 색 #18BCF2
- zigbee (Zigbee, 집·기기): simple-icons zigbee + 공식 색 #EB0443
- mqtt (MQTT, 집·기기): simple-icons mqtt + 공식 색 #660066
- raspberry-pi (Raspberry Pi, 집·기기): simple-icons raspberrypi + 공식 색 #A22846
- ubiquiti (Ubiquiti, 집·기기): simple-icons ubiquiti + 공식 색 #0559C9

## 우리 공급사 보강 (2026-12-12)

방침: Hana가 연결하는 공급사·제작사 로고는 모두 있어야 합니다. 그래서 CC0·MIT 출처가 없거나 낡았으면 회사가 자기 사이트에 올린 로고 SVG(브랜드 자료 페이지, 사이트 헤더 SVG, favicon.svg)를 출처 `official`로 씁니다. 받은 파일은 `official/`에 바이트 그대로 두고, brands.json에 url·받은 날짜(fetched)·"trademark, nominative use to identify the service"를 적습니다. 들여오기(vendor-icons.mjs)는 favicon의 안쪽 그림 칸 꺼내기, 단색은 모든 색을 currentColor로, 컬러는 검정만 currentColor로 바꾸는 것만 합니다(좌표는 손대지 않음). 래스터만 있으면 넣지 않습니다.

- openrouter (OpenRouter): 로고 바뀜. 전: Simple Icons 16.40.0 openrouter(옛 갈래 화살표 마크), 색 #94A3B8(회색, 공식 색 아님). 후: openrouter.ai/brand(제목 "Brand Assets - Official OpenRouter Logos")의 Glyph SVG(원과 꼬리가 붙은 새 마크, 1024×730). 단색은 glyph-ink.svg 모양, 색은 Grape #7624F4(공식 "Light backgrounds"), 다크 테마 color는 Volt #C8FF00(공식 "Dark backgrounds", brands.json `darkHex`). 사이트 헤더 inline SVG(aria-label="OpenRouter")와 path가 같고, 포털(lib/brand-icons.ts)도 같은 브랜드킷 글리프를 쓰고 있음. 근거: https://openrouter.ai/brand 200, https://openrouter.ai/brand/logos/transparent/glyph/svg/glyph-ink.svg 200 (#03080A), glyph-grape.svg (#7624F4), glyph-volt.svg (#C8FF00), glyph-cloud.svg (#FCFCFE). favicon은 /favicon/glyph.png(래스터)라 쓰지 않음.
- opengateway (OpenGateway): 더함. API 주소 `https://apis.opengateway.ai/v1`로 회사 사이트 opengateway.ai(운영 Sionic AI)를 확인. 단색은 사이트 /logo.svg(1140×650, currentColor 선 로고), 컬러는 /icon.svg(= /favicon.svg, 같은 좌표에 #5AA8F5·#22D3EE·#8CC2F7). 대표 색 #5AA8F5. 칸은 가로로 긴 심볼이라 정사각 칸 안에서 위아래가 비지만 워드마크가 아닌 심볼이라 넣음. 참고: opengateway.ai/legal/terms-of-service에 "Nothing in these Terms grants you any right to use our trademarks, logos, or branding without our prior written consent."가 있어 포털은 11-11부터 글자 표시(모노그램)를 썼습니다. 이번에는 서비스 식별용(nominative use)으로만 넣었습니다. 근거: https://opengateway.ai 200, https://opengateway.ai/logo.svg 200, https://opengateway.ai/icon.svg 200.
- opendesign (OpenDesign): 더함(앞 차수 제외 → 포함). 사이트 헤더 `.brand-symbol` 이미지가 SVG(291×291, #202020)이고 파일 주소가 내용 해시(sha256 1257306170d1…)라 받은 파일과 해시가 같음. 짙은 색이라 다크 테마 color는 흰색. favicon.svg(둥근 사각 안 같은 심볼, #26251E)는 앱 아이콘 모양이라 헤더 심볼을 씀. 포털과 같은 마크. 근거: https://open-design.ai 200, https://r.open-design.ai/files/1257306170d14488e993cb1f97b86aad8840a3f866f1978e0fd24b9a3c7832d8 200.
- kt (KT): 더함. Simple Icons 16.40.0·lobehub 1.107.0에 없음(KTM·Ktor만 있음). www.kt.com 헤더 로고가 `https://cfm.kt.com/images/v2/layout/gnb-ktlogo.svg`(32×32 'kt' 마크와 빨간 띠, 검정·#FF0000). 단색은 그 모양, 컬러는 원본(검정은 글자 색을 따라 다크 테마에서 흰색). 그림이 32칸 안에서 작아 box [2.5, 2.5, 27, 27]. 분류 korea. 별칭에 KT 모델 Mi:dm(midm). 근거: https://www.kt.com 200(헤더 img src를 브라우저로 확인), gnb-ktlogo.svg 200.
- commandcode (Command Code): 색 더함. commandcode.ai/brand의 Logomark(symbol.svg, black-symbol-commandcode.svg)는 검은 둥근 사각 안 흰 ⌘이고 "Logomark colors are fixed"라 색을 검정 #000000으로 둠(다크 테마는 흰색). 단색 모양은 lobehub commandcode(⌘)를 그대로 씀: 공식 Logomark는 바탕 사각이 있어 단색으로 칠하면 꽉 찬 사각이 되므로. 근거: https://commandcode.ai/brand 200, https://raw.githubusercontent.com/CommandCodeAI/command-code/refs/heads/main/.github/commandcode/symbols/symbol.svg 200.

Hana 공급사 id → 로고(이름 그대로·별칭, `resolveBrandIcon`):

- 공급사: opencode-go·opencode-go2·opencode-go3 → opencode, commandcode·commandcode2·commandcode3 → commandcode, opendesign·opendesign2·opendesign3 → opendesign, opengateway → opengateway, openrouter → openrouter, chatgpt·chatgpt-credits·openai-credits → openai, claude·claude-credits(·claude-max) → claude, gemini-credits·gemini-credits-pin → gemini, agy·agy-cli·antigravity → antigravity, kimi(·kimi-code) → kimi, mistral·mistral-vibe → mistral, hermes → hermes-agent, hana-local → hana, xai → xai.
- 제작사: anthropic, openai, google, deepseek, moonshot, xai, upstage, kt, hana(모두 이름 그대로).
- 별칭은 다른 브랜드 이름·별칭과 겹치면 빌드가 멈춥니다(build-icons.mjs). antigravity의 자기 이름 별칭은 뺌.
- 사용량 화면의 공급사 id: bailian-token-plan → alibaba(Bailian은 Alibaba Cloud 모델 서비스).

## 넣지 못한 것

- slack: No CC0 or MIT source (removed from Simple Icons, not in lobehub).
- toss: No CC0 or MIT source. The official brand page (https://brand.toss.im, 2026-CI zips) ships the Toss symbol only as a raster image inside .ai/.png, not as vector paths.
- wechat-pay: Not in Simple Icons 16.40.0 or lobehub 1.107.0; no official SVG download found.
- 한국 서비스(쿠팡, 카카오페이, 카카오뱅크, 네이버페이, 네이버지도, 신한, KB국민, 하나은행, NH농협, 코레일, 대한항공, 아시아나, 배달의민족, SKT, LG U+, 티머니, 무신사, 당근 등): CC0·MIT 출처가 없고, 공식 CI·브랜드 자료 페이지에서 SVG를 받지 못했습니다(404·403이거나 .ai·PNG만 있음).
- 워드마크뿐인 마크(Kakao, Visa, Intel, AMD, Uber, LG, AliExpress, Taobao, Trip.com, FlightAware, Philips Hue, Google Pay, Samsung Pay): 정사각 칸에서 알아보기 어려워 넣지 않았습니다(Kakao는 KakaoTalk 심볼이 있음).

## 2026-12-13 확장 (187 → 408)

요청: 헤이홈·Bluetooth·Wi-Fi, 삼성·LG·갤럭시 등 한국 기업·서비스, SOOP·치지직·씨미·유튜브 등 방송 플랫폼, ego lite·Aside를 비롯한 브라우저, 네이버 서비스 로고.

- 출처 순서: Simple Icons(CC0) → theSVG(MIT) → 회사 사이트가 직접 올린 SVG(official) → Wikimedia Commons SVG. 래스터·래스터를 품은 SVG·`<text>` SVG는 넣지 않았습니다.
- official·wikimedia·theSVG 원본은 svgo로 다듬고(스타일→속성, 도형→path, 화면 전체 clipPath 제거), 여러 색 로고의 단색판은 벡터 원본을 그려 윤곽을 땄습니다(`scripts/lib/brand-svg.mjs` traceMono, `trace: true`).
- 모든 새 마크를 단색·컬러·다크 배경으로 그려 빈 그림·덩어리를 확인했습니다. Threads 단색이 검은 덩어리로 나오던 것을 고쳤고, 현대백화점 CI는 단색판이 깨져 뺐습니다.
- `kind: wordmark`는 정사각 심볼이 없어 가로 글자 로고를 넣은 것입니다.
- 새 분류: browser(브라우저), streaming(방송·스트리밍), naver(네이버), connect(연결·규격).

### 브라우저·연결 규격·스마트홈 (47)

ego-lite, aside, firefox, microsoft-edge, opera, opera-gx, brave, arc, dia, vivaldi, tor-browser, duckduckgo, zen-browser, librewolf, floorp, mullvad, chromium, samsung-internet, ladybird, yandex, internet-explorer, orion, kagi, ecosia, startpage, bluetooth, wifi, nfc, qi, airplay, airplay-audio, google-cast, dlna, matter, z-wave, hdmi, homekit, alexa, philips-hue, ikea, ifttt, homebridge, tasmota, shelly, openhab, sonos, threads

### 방송·영상·음악·콘텐츠 (60)

soop, afreecatv, cime, popcon, pandalive, flextv, grip, kakaotv, kick, tiktok, bilibili, niconico, youtube-music, youtube-shorts, youtube-studio, youtube-gaming, youtube-kids, youtube-tv, vimeo, vimeo-livestream, dailymotion, rumble, floatplane, picarto, facebook-live, crunchyroll, paramount-plus, plex, tubi, itvx, tv4play, viaplay, triller-tv, google-tv, steam, vlc, netflix, tving, wavve, watcha, weverse, laftel, disney-plus, prime-video, apple-tv, melon, apple-music, soundcloud, tidal, deezer, napster, pandora, lastfm, kakaopage, kakaowebtoon, ridi, millie, lezhin, toptoon, webtoon

넣지 못한 것:

규칙: 래스터(PNG·ICO·JPG)·래스터를 품은 SVG·글꼴 글자(`<text>`)는 받지 않는다. 아래는 그런 이유로, 또는 접속이 안 돼서 넣지 못한 브랜드와 찾아본 곳이다.

#### 라이브 방송

- **WINK TV (윙크TV)** — 정사각/워드마크 SVG 없음.
  찾아본 곳: https://www.winktv.co.kr/ (머리말 HTML에 SVG 0개, 로고는 PNG `https://cdn.pandalive.co.kr/static/logo/winktv.png`), https://winktv.co.kr/ (같은 4KB 안내 페이지), /favicon.svg·/logo.svg·/img/logo.svg·/images/logo.svg (전부 HTML 안내문 반환)
- **Hakuna Live (하쿠나)** — 사이트가 없음.
  찾아본 곳: https://www.hakuna.tv/ (JS로 /lander 이동), https://www.hakuna.tv/lander → 403, GoDaddy 매물 페이지(forsale.godaddy.com)로 넘어감
- **MobyTV (모비TV)** — 도메인 해석 실패.
  찾아본 곳: https://www.mobitv.co.kr/, https://mobitv.co.kr/ (DNS 없음), https://www.mobitv.net/ (114바이트 빈 페이지, SVG·favicon.svg 전부 없음)
- **네이버 쇼핑라이브** — 로고 SVG 없음.
  찾아본 곳: https://shoppinglive.naver.com/home (SVG 9개가 전부 카테고리 아이콘), /favicon.svg·/nstatic/images/logo.svg·/static/logo.svg·/static/images/logo.svg (404/403), https://ssl.pstatic.net/imgshoplive/static/logo.svg (403)
- **Bigo Live** — SVG 없음, 로고가 PNG뿐.
  찾아본 곳: https://www.bigo.tv/ko/ (로고는 `_nuxt_cdn_/img/logo.7df8d8.png`·`bigologo.99e4f3.png`), /favicon.svg·/img/logo.svg·/logo.svg·https://static-web.bigolive.tv/as/bigo-static/logo.svg·/as/bigo-static/icon/logo.svg (전부 404)
- **Trovo** — 접속 불가.
  찾아본 곳: https://trovo.live/ (DNS 없음), https://trovo.io/ (→ ww17.trovo.io 리다이렉트), simple-icons 16.40.0에 없음
- **SOOP 정사각 심볼** — 워드마크만 있음(soop.svg로 받음). 정사각 심볼 SVG는 공개돼 있지 않음.
  찾아본 곳: https://www.sooplive.com/ (머리말 SVG 0개, favicon.ico만), https://res.sooplive.com/images/svg/soop_symbol.svg·soop_icon.svg·logo.svg·https://res.afreecatv.com/images/svg/soop_symbol.svg·soop_logo_symbol.svg (전부 HTML 안내문 반환), CSS 19개 번들에서 찾은 SVG는 global_soop_logo.svg·soop_logo.svg·soop_logo_dark.svg 세 워드마크뿐

#### 영상 OTT

- **쿠팡플레이** — 공개 SVG 3개 모두 래스터 PNG를 `<image>`/`data:image/png`로 품고 있어 규칙상 넣지 않았다.
  찾아본 곳: https://www.coupangplay.com/ (`images/svg/web_footer_logo_light.svg`·`web_gnb_logo_new.svg`), 같은 CDN의 web_gnb_logo_new-light.svg·web_footer_logo_dark.svg·logo_coupangplay.svg·logo_coupangplay_symbol.svg·logo_coupangplay_wordmark.svg (403), /static/logo.svg·https://image.coupangplay.com/svg/logo.svg (없음), https://news.coupang.com/·https://www.coupang.jobs/ (쿠팡 회사 로고만)
- **U+모바일tv** — 로고 SVG 없음.
  찾아본 곳: https://www.uplusmobiletv.com/ (DNS 없음), https://www.lguplus.com/ (SVG 79개 모두 UI 아이콘·스프라이트, 로고는 이미지), /static/pc-static/common/images/indv/logo_uplus.svg·/indv-biz/base/logo_uplus.svg·/ci.svg (404)

#### 음악

- **지니뮤직 (Genie)** — 로고 SVG 없음, 공식 CDN이 SVG 요청을 err_page.html로 돌린다.
  찾아본 곳: https://www.genie.co.kr/ (CSS `.logo a`가 `image.genie.co.kr/imageg/web/common/logo_genie_5.0.png` 배경), https://mw.genie.co.kr/ (SVG 0개), https://image.genie.co.kr/imageg/web/common/logo_genie_5.0.svg·logo_genie.svg·genie_symbol.svg·genie_bi.svg·imageg/web/pc/logo.svg (전부 302→err_page.html 또는 HTML), 위키미디어 Commons 검색 "Genie Music"은 다른 지니(Genie+·Genie Records)만 나옴
- **벅스 (Bugs)** — 로고 SVG 없음.
  찾아본 곳: https://music.bugs.co.kr/ (CSS 3개에 로고 그리기 규칙·.svg 0개, `.logoArea`가 PNG 배경), https://m.bugs.co.kr/ (SVG 0개), /favicon.svg·https://image.bugsm.co.kr/logo.svg·/common/logo.svg·/images/common/logo.svg·/design/logo/logo_bugs.svg·/design/2019/logo/logo_bugs.svg (404)
- **FLO (플로)** — SPA이고 로고가 CSS 스프라이트 PNG.
  찾아본 곳: https://www.music-flo.com/ (HTML 2KB 껍데기, CSS 1개·JS 5개), `cdn.music-flo.com/poc/p/fe/.../main.css` 안 로고는 `img/sprite/sp_button.png`·`sp_icon.png` 스프라이트, main.js 1.8MB에 svg 문자열은 default-image.svg 하나, /img/logo.svg·/img/flo_logo.svg·/img/ci.svg·/img/bi_flo.svg·cdn/img/logo_flo.svg·cdn/.../img/logo_flo.svg (404/HTML), 위키미디어 "FLO Logo.svg"·"FLO logo.svg"는 다른 회사(EV 충전 FLO·영국 걸그룹 FLO) 로고라 넣지 않았다
- **바이브 (Vibe)** — 네이버 그룹(vibe.naver.com)이라 지시대로 뺐다. 참고: `cdn-vibe.pstatic.net/.../svg/sp_vibeBaSJYaZh.svg` 같은 스프라이트가 있다.

#### 콘텐츠

- **버블 (bubble)** — 접속 불가.
  찾아본 곳: https://bubble.network/·https://www.bubble.network/ (타임아웃), https://bubbleforfans.com/ (DNS 없음), 위키미디어 Commons "Bubble K-pop fan" 0건

#### 참고
- 카카오TV는 서비스가 종료돼(tv.kakao.com = 종료 안내) 남은 공개 로고를 위키미디어에서 받았다(kakaotv.svg).
- 멜론은 공식 CDN이 로고를 PNG로만 올려서, 위키미디어의 멜론 앱 로고 SVG를 받았다(melon.svg).

### 한국 기업·서비스 (96)

samsung-pay, lg, kia, nexon, pubg, kakao, korean-air, asiana-airlines, coupang, kakao-bank, lg-energy-solution, lg-ai-exaone, musinsa, olive-young, daiso, upbit, kakao-t, daum, kakao-entertainment, kb-kookmin, shinhan-bank, nh-bank, korea-post, hyundai-card, bc-card, sk, korail, srt, jeju-air, tway-air, hanwha, lotte, cj, ncsoft, netmarble, smilegate, pearl-abyss, hybe, jyp-entertainment, yg-entertainment, sm-entertainment, lg-uplus, webos, galaxy, bixby, samsung-wallet, one-ui, samsung-notes, coway, emart, cu, gs25, sk-hynix, kbank, hana-bank, woori-bank, ibk, gmarket, seven-eleven, toss, krafton, lg-gram, skt, posco, hejhome, socar, coupang-eats, genesis, tmap, wanted, jobkorea, remember, t-world, hyundai-motor, yeogi-eottae, kakaopay, gs, samsung, tving, sk-innovation, hanjin, hyundai-capital, hyundai-marine-fire, hd-hyundai, samsung-fire, samsung-tv-plus, samsung-flow, samsung-medison, samsung-heavy, lotte-wellfood, lg-hellovision, binggrae, kia-tigers, class101, lg-electronics, nol-universe

넣지 못한 것:

받은 id 97개: asiana-airlines, bc-card, binggrae, bixby, cj, class101, coupang, coupang-eats, coway, cu, daiso, daum, emart, galaxy, genesis, gmarket, gs, gs25, hana-bank, hanjin, hanwha, hd-hyundai, hejhome, hybe, hyundai-capital, hyundai-card, hyundai-dept, hyundai-marine-fire, hyundai-motor, ibk, jeju-air, jobkorea, jyp-entertainment, kakao, kakao-bank, kakao-entertainment, kakao-t, kakaopay, kb-kookmin, kbank, kia, kia-tigers, korail, korea-post, korean-air, krafton, lg, lg-ai-exaone, lg-electronics, lg-energy-solution, lg-gram, lg-hellovision, lg-uplus, lotte, lotte-wellfood, musinsa, ncsoft, netmarble, nexon, nh-bank, nol-universe, olive-young, one-ui, pearl-abyss, posco, pubg, remember, samsung, samsung-fire, samsung-flow, samsung-heavy, samsung-medison, samsung-notes, samsung-pay, samsung-tv-plus, samsung-wallet, seven-eleven, shinhan-bank, sk, sk-hynix, sk-innovation, skt, sm-entertainment, smilegate, socar, srt, t-world, tmap, toss, tving, tway-air, upbit, wanted, webos, woori-bank, yeogi-eottae, yg-entertainment

#### 미수집(찾아본 곳)

- **갤럭시 스토어 (Galaxy Store)**: commons File:Samsung Galaxy Store logo.svg (래스터 data:image 포함 반려), https://galaxystore.samsung.com/ (inline SVG 0), simple-icons/thesvg 없음
- **Samsung Health**: https://www.samsung.com/sec/apps/samsung-health/ (parking page 404), commons 검색 0건, enwiki 파일 목록에 SVG 없음
- **Samsung Members**: https://www.samsung.com/sec/apps/samsung-members/ (parking page), commons 검색 무관 결과만
- **Galaxy AI**: https://www.samsung.com/sec/galaxy-ai/ (parking page), commons/enwiki SVG 없음
- **LG ThinQ**: https://www.lge.co.kr/thinq (404), commons 'LG ThinQ brand logo.png'는 PNG, 사이트 inline SVG 없음
- **EXAONE 전용 워드마크**: commons/enwiki SVG 없음. thesvg lg-ai-kmmlu-exaone(LG AI)를 lg-ai-exaone으로 수집
- **카카오맵 (Kakao Map)**: https://map.kakao.com/ (403), commons/enwiki SVG 없음
- **카카오스토리 (Kakao Story)**: https://story.kakao.com/ (404), commons 검색 결과는 Kakao Entertainment 로고뿐
- **카카오모빌리티 (Kakao Mobility)**: https://www.kakaomobility.com/ (inline SVG 0, 로고는 CSS 배경), commons SVG 없음
- **페이코 (PAYCO)**: https://www.payco.com/ (inline SVG 0), commons 'PAYCO' 검색 0건
- **삼성카드**: https://www.samsungcard.com/ (inline SVG 0), commons 'Samsung card logo.jpg'는 JPG, enwiki SVG 없음
- **빗썸 (Bithumb)**: https://www.bithumb.com/react (로고 SVG 없음), content.bithumb.com/resources/img/comm/seo/logo.svg는 HTML, commons 'Bithumb logo.png'는 PNG
- **뱅크샐러드 (Banksalad)**: https://www.banksalad.com/ (favicon.svg 403), commons 'Banksanad CI.png'는 PNG
- **네이버페이 (Naver Pay)**: https://pay.naver.com/ (로그인 리다이렉트), commons/enwiki SVG 없음
- **토스뱅크 (Toss Bank)**: static.toss.im/logos/svg/logo-bank.svg 래스터 임베드, commons 'TossBank Logo Primary.png'는 PNG
- **토스증권 (Toss Securities)**: static.toss.im/logos/svg/logo-securities.svg와 illusts/logo-securities.svg 모두 래스터 임베드, commons SVG 없음
- **배달의민족 (Baemin)**: https://www.baemin.com/ (로고 PNG만), commons 'Baedal Minjok.jpg'는 JPG
- **요기요 (Yogiyo)**: https://www.yogiyo.co.kr/ (inline SVG 0, favicon PNG), commons SVG 없음
- **당근 (Karrot)**: https://www.daangn.com/ (favicon PNG), commons 'Karrot' 검색은 당근 이모지뿐
- **29CM**: https://www.29cm.co.kr/ (로고 PNG), commons SVG 없음
- **지그재그 (Zigzag)**: https://zigzag.kr/ (로고 PNG, CDN SVG 403), commons SVG 없음
- **에이블리 (Ably)**: https://www.a-bly.com/ (403), commons/enwiki SVG 없음
- **11번가 (11STREET)**: https://www.11st.co.kr/ (inline SVG 0), commons/enwiki SVG 없음
- **옥션 (Auction)**: https://www.auction.co.kr/ (403), commons/enwiki SVG 없음
- **SSG.COM**: https://www.ssg.com/ (403), commons 'SSG' 검색은 무관(군사·스포츠)
- **롯데ON (Lotte ON)**: https://www.lotteon.com/ (inline SVG 0), commons SVG 없음(롯데 그룹 로고만)
- **마켓컬리 (Kurly)**: https://www.kurly.com/main (로고 PNG·CDN SVG 403), commons SVG 없음
- **오늘의집 (Ohouse)**: https://ohou.se/ (403), commons 검색 무관
- **야놀자 (Yanolja)**: https://nol.yanolja.com/ (img_brand_logo.svg는 사이트 섹션 배너), commons/enwiki SVG 없음. 놀유니버스 로고를 수집했으나 yanolja 항목에는 넣지 않았다
- **직방 (Zigbang)**: https://www.zigbang.com/ (inline SVG 2개는 UI 아이콘), commons SVG 없음
- **다방 (Dabang)**: https://www.dabangapp.com/ (inline SVG 0, favicon ICO), commons 검색 0건
- **사람인 (Saramin)**: https://www.saramin.co.kr/ (svg use 참조·로고는 이미지), commons 'Saramin' 검색 무관
- **에브리타임 (Everytime)**: https://everytime.kr/ (inline SVG 0), commons 검색 무관
- **브런치 (Brunch)**: https://brunch.co.kr/ (리다이렉트 루프), commons 'Brunch.svg'는 음악 앨범 로고
- **티머니 (Tmoney)**: https://www.tmoney.co.kr/ (inline SVG 0), commons 'Tmoney Brand Logo.png'는 PNG
- **인천국제공항**: https://www.airport.kr/ (images/logo.svg는 HTML), commons SVG 없음
- **진에어 (Jin Air)**: https://www.jinair.com/ (403), commons 'Jin Air logo.svg'는 삭제(404)
- **위닉스 (Winix)**: https://www.winix.co.kr/ (본문 253바이트, 로고 SVG 없음), commons 검색은 제품 사진뿐
- **쿠쿠 (Cuckoo)**: https://www.cuckoo.co.kr/ (403), commons/enwiki SVG 없음

### 네이버 (20)

naver-whale, naver-band, naver-papago, naver-mybox, naver-smartstore, naver-cloud, naver-works, naver-membership, naver-pay, naver-stock, naver-kin, naver-tv, naver-blog, chzzk, zepeto, snow, clova, hyperclova-x, vibe, line

넣지 못한 것:

아래는 README 규칙대로 Simple Icons → theSVG → 공식 사이트 → Commons 순서로 찾아봤지만 벡터 SVG 원본을 얻지 못한 것들이다(래스터만 있거나 페이지가 빈 껍데기, JS 모듈 경로가 404).

- 네이버 메일: https://mail.naver.com (https://nid.naver.com/nidlogin.login 으로 리다이렉트, https://ssl.pstatic.net/static/nid/login/ 에서는 Apple/Google/LINE 소셜 아이콘 SVG만). https://mail.naver.com/favicon.svg 404, manifest 없음.
- 네이버 카페: https://section.cafe.naver.com/ca-fe/ (화면 자체는 빈 껍데기). https://ca-fe.pstatic.net/web-section/js/app.12e68f16.js 안에 img/icon-logo-naver-cafe.svg·icon-logo-naver.svg 모듈 이름만 있고 https://ca-fe.pstatic.net/web-section/img/icon-logo-naver-cafe.svg 등은 404. commons "Naver Cafe" 0건.
- 네이버 시리즈 / 시리즈온: https://series.naver.com (https://series.naver.com/novel/home.series). favicon은 .ico 뿐(https://ssl.pstatic.net/static/nstore/series_favicon_152.ico), CSS·JS에 로고 SVG 없음. https://ssl.pstatic.net/static/nstore/logo_series.svg 등 추정 경로 404.
- 네이버 지도: https://map.naver.com/p/ (렌더된 DOM 비어 있음). https://ssl.pstatic.net/static/maps/assets/icons/ 에 favicon.ico·PNG만. maps-service JS 번들(index-9384955.js + 청크 49개) 안에 logo.svg 문자열 없음.
- 네이버 쇼핑: https://shopping.naver.com/ns/home (HTTP 405). https://sell.smartstore.naver.com 의 스마트스토어 로고만 있고 쇼핑 자체 로고 없음.
- 네이버 뉴스: https://news.naver.com (https://ssl.pstatic.net/static.news/image/news/m/2024/10/24/logo_naver.svg 는 흰색 20x20 네이버 심볼일 뿐 뉴스 로고가 아님). 뉴스 favicon은 .ico(https://mimgnews.pstatic.net/image/news/m/2023/favicon/favicon.ico).
- 네이버 부동산: https://land.naver.com (GNB에 네이버·페이·증권 워드마크만 있고 부동산 자체 로고 SVG 없음. https://ssl.pstatic.net/static/m/land/img/og_land.png 는 OG 래스터).
- 네이버 캘린더: https://calendar.naver.com/main (응답 본문 507바이트 빈 껍데기, favicon 없음, manifest 없음).
- 네이버 메모: https://memo.naver.com (https://nid.naver.com 로 리다이렉트, SVG 없음).
- 네이버 사전: https://dict.naver.com (footer 로고는 PNG만: https://ssl.pstatic.net/dicimg/dic-home-service/style/202608121148/img/footer_naver_logo.png, favicon .ico). manifest.json 아이콘 4개 모두 PNG.
- 네이버 스포츠: https://sports.naver.com (https://m.sports.naver.com/index, favicon PNG: https://ssl.pstatic.net/static/sports/common/2025/Favicon_152.png).
- 네이버 예약: https://booking.naver.com (헤더 서비스명이 h2 텍스트 "예약", 로고 SVG는 네이버 심볼뿐). https://booking.pstatic.net/user/mobile/public/favicon.ico.
- 네이버 키즈: https://kids.naver.com 접속 실패(연결 안 됨). Commons "Naver Kids" 0건.
- 클로바노트: https://clovanote.naver.com (CSS 7개·JS 번들에서 .svg 참조 0건, og 이미지 PNG만).
- 네이버 게임(게임 라운지): https://game.naver.com 의 https://ssl.pstatic.net/static/nng/resource/common/favicon.svg 는 벡터로 받았으나 렌더 결과가 네이버 게임 라운지 로고인지 확인되지 않아 manifest에서 뺐다(성격 불명 배지 타일).
- 네이버 플러스 멤버십·네이버웍스·네이버클라우드·네이버TV·블로그·웨일·밴드·파파고·MYBOX·스마트스토어·N Pay·증권·지식iN·클로바·HyperCLOVA X·VIBE·치지직·제페토·SNOW는 manifest에 있다.
- 네이버웹툰·LINE은 Simple Icons에 있어 파일 없이 slug로 적었다(webtoon, line).

#### Commons에서 확인한 것 (받은 것)
- File:Naver Blog.svg (CC0), File:Naver TV logo.svg (PD), File:Logo SNOW.svg (PD), File:Chzzk Logo.svg (PD), File:Zepeto logo.svg (PD), File:Naver Clova Logotype.svg (PD).
- 그 밖에 File:Naver Logotype.svg·File:Naver Now Logo.svg·File:NAVER LABS LOGO.svg 는 네이버 본체·NAVER NOW·LABS 것이라 이 그룹 id로 쓰지 않았다.


## 2차 확장 (2026-12-13)

- 408 → 602개, 신규 194개. 해외 189개를 AI 9·업무 14·커뮤니티 9·클라우드/인프라 57·개발 24·보안 22·집 4·메신저 3·여행/교통/지도 26·쇼핑 9·결제 12개로 확장했다. 방송·음악 확대 없음. Toss는 기존 `toss` 1개만 유지.
- 해외 출처·정책: `ROUND2-SOURCES.md`. Simple Icons 16.40.0(CC0 배포)·LobeHub 1.107.0(MIT 배포)에서 원본을 확보했으며, 배포 라이선스가 상표권/브랜드별 사용조건까지 면제하는 것은 아니다. 개별 source/license/brand policy를 기록했다.
- 국내: 네이버 메일(공식 SVG sprite ic34_mail_on, mono는 대응 ic34_mail), 카페(공식 webpack 한글 워드마크, 컵 심볼 아님), 지도(모바일 공식 SvgIconMapLogo N 핀 path), 배민(공식 배민커리어 헤더 SVG 중 배민 원본 subpath만, 커리어 글자 제외), 당근(공식 홈 심볼·워드마크). 출처와 추출 범위를 manifest에 기록. 공식 자산은 오픈 재사용 허가가 아니며 상표·저작권 유보.
- 가짜 생성 SVG, Lawnicons 지도 재디자인, raster-embedded SVG, 배민 베트남 로고는 배제했다. AI/PDF 시도는 래스터 마스크 포함으로 폐기했다. 새 그림을 그리거나 래스터를 추적하지 않았다.
- `scripts/audit-brands-round2.py`: 194개 각각 mono/light/color/dark CairoSVG 582 렌더, 빈 도형·스크립트·래스터 임베드·외부 참조 검사, 전체 alias 충돌 검사, 신규 streaming/media 없음, Toss 유일성 검사. VM 결과 602/194/errors=[]; 4장 contact sheet 생성. 메일 gradient 원본을 억지 단색화하면 면이 막히므로 별도 공식 mono vector를 사용한다.
- 시각 제한: 실제 문서 페이지 브라우저 검증은 배포 단계에서 별도로 수행한다. 자동 렌더 성공이 최신 로고의 픽셀 동일성이나 모든 상표의 사용허가를 보장하지 않는다.

- 후속 호환 수정: 메일 컬러의 XML namespace 접두어 ns1:href를 SVG2 href로 바꿨다. React inline fragment에서 루트 namespace가 사라져도 use 참조가 유지된다. 원본 official 파일은 보존.

## 602-mark visual audit

Active catalog: 602 → 600, with AfreecaTV consolidated into SOOP and NextDNS removed. Bixby, Internet Explorer, and Snow are restored or corrected instead of being dropped.
