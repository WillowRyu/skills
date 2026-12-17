# Willow Skills

[English](README.md) | **한국어**

**Claude Code, Codex, Antigravity(App / IDE / CLI), Gemini CLI** 및 [Agent Skills](https://agentskills.io) 호환 도구에서 사용하는 WillowRyu의 스킬·워크플로 모음입니다. 각 플러그인을 개별 설치할 수 있으며, 도구별 설치 방법은 아래와 같습니다.

## 설치

### Claude Code

```
/plugin marketplace add WillowRyu/skills
/plugin install <plugin>@willow
/reload-plugins
```

- `<plugin>`은 아래 플러그인 이름 중 하나입니다 (예: `study-coding-mode`).
- **나중에 업데이트:** `/plugin marketplace update willow` 실행 후 `/plugin install <plugin>@willow` 다시.

### Codex

`PATH`에서 실행 가능한 Node.js 18 이상과 플러그인·`UserPromptSubmit` 훅을 지원하는 Codex가 필요합니다. 패키지는 Codex CLI 0.147.0에서 확인했습니다.

```bash
codex plugin marketplace add WillowRyu/skills
codex plugin add study-coding-mode@willow
```

Codex가 플러그인 훅의 신뢰 여부를 물으면 내용을 검토하고 허용한 뒤 새 작업을 시작하세요. 자동 학습 모드 알림에는 훅 신뢰가 필요합니다. [Codex 훅 문서](https://learn.chatgpt.com/docs/hooks#plugin-bundled-hooks)

- **업데이트:** `codex plugin marketplace upgrade willow` 실행 후 `codex plugin add study-coding-mode@willow`를 다시 실행하고 새 작업을 시작하세요. 훅이 변경되어 확인을 요청하면 다시 검토하세요.
- **로컬 체크아웃으로 개발:** GitHub 주소 대신 `codex plugin marketplace add /absolute/path/to/skills`를 실행한 뒤 같은 설치 명령을 사용하세요. 이후 로컬 수정은 Codex의 `$plugin-creator`에 이 로컬 마켓플레이스의 플러그인 업데이트를 요청하세요. 업데이트 절차가 버전의 캐시 식별자를 갱신하고 패키지를 재설치합니다. 이후 새 작업을 시작하세요.
- 현재 Codex 마켓플레이스에는 `study-coding-mode`, `command-code-delegate`, `ambitious-prompt`가 포함됩니다. `agent-handoff`는 아래의 기존 범용 스킬 설치 경로를 사용하세요. 원본 저장소에는 아직 Codex 플러그인 manifest가 없습니다.

### Antigravity (App / IDE / CLI)

현재 `ambitious-prompt`에 네이티브 Antigravity 플러그인 manifest(`.antigravity-plugin/plugin.json`)가 포함되어 있습니다.

**Antigravity CLI(`agy`)**를 쓰면 GitHub 하위 경로 또는 로컬 체크아웃에서 바로 설치할 수 있으며, `~/.gemini/config/plugins/`에 설치된 플러그인은 Antigravity App과 Antigravity IDE에도 자동 동기화됩니다:

```bash
agy plugin install https://github.com/WillowRyu/skills/tree/main/plugins/ambitious-prompt
```

로컬 체크아웃에서 설치할 때(또는 대화형 `agy` 세션에서 `/plugin install /absolute/path/to/skills/plugins/ambitious-prompt`):

```bash
agy plugin install ./plugins/ambitious-prompt
```

`agy` CLI 없이 **Antigravity App / IDE**만 쓰는 경우에는 아래의 범용 Agent Skills CLI(`npx skills`)로 스킬을 설치하거나, `plugins/ambitious-prompt` 폴더를 `~/.gemini/config/plugins/ambitious-prompt`(전역) 또는 `<project>/.agents/plugins/ambitious-prompt`(워크스페이스)에 복사하면 됩니다.

### Gemini CLI

GitHub에서 개별 스킬을 바로 설치할 수 있습니다(기본값은 전역 `user` 범위 `~/.gemini/skills/`; 현재 프로젝트에만 설치하려면 `--scope workspace` 추가):

```bash
gemini skills install https://github.com/WillowRyu/skills.git --path plugins/ambitious-prompt/skills/ambitious-prompt
```

`ambitious-prompt`에는 `gemini-extension.json`도 포함되어 있으므로, 로컬 체크아웃에서 Gemini CLI 확장(extension)으로 설치하거나 링크할 수도 있습니다:

```bash
gemini extensions install ./plugins/ambitious-prompt
# 로컬 수정 사항을 즉시 반영하려면 심볼릭 링크:
gemini extensions link ./plugins/ambitious-prompt
```

대화형 세션에서는 `/skills list`로 인식을 확인하고, 로컬 수정 후 `/skills reload`로 다시 불러올 수 있습니다.

### 그 외 코딩 에이전트 및 모델

- **Agent Skills 표준을 지원하는 모든 코딩 에이전트**(Cursor, Windsurf, GitHub Copilot, OpenCode, Cline, Roo Code 및 Antigravity·Gemini CLI):
  ```bash
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g
  # 감지/설정된 모든 에이전트에 한 번에 설치:
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g -a '*'
  ```
  또는 `plugins/<name>/skills/<name>/` 폴더를 `~/.agents/skills/<name>/`(전역)이나 `<project>/.agents/skills/<name>/`(워크스페이스)에 직접 복사해도 됩니다.
- **웹 채팅, API 및 기타 모든 LLM**(ChatGPT, Claude.ai, Gemini 웹, DeepSeek, 로컬 LLM 등):
  [`ambitious-prompt`](plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md)처럼 스크립트·훅·호스트 전용 API가 없는 순수 지침 스킬은 별도 플러그인 로더 없이도 사용할 수 있습니다. `SKILL.md`의 상단 `---` YAML frontmatter 아래 본문을 시스템 프롬프트, 맞춤 지침(Custom Instructions), ChatGPT Custom GPT / 프로젝트, Claude 프로젝트, Gemini Gem에 붙여넣거나, 대화창에 바로 붙여넣은 뒤 작업·프롬프트 초안을 입력하면 됩니다. 로컬 저장소나 도구 접근이 없는 환경에서도 3단계 사다리와 `Needs`·`Judge`를 그대로 만들어 주므로, 고른 단계를 코딩 에이전트에 옮겨 실행할 수 있습니다.

## 플러그인

### `agent-handoff`

Claude Code 플러그인:

```
/plugin install agent-handoff@willow
```

Codex — 스킬 4개를 함께 설치:

```bash
npx skills@latest add WillowRyu/agent-handoff --skill '*' -g -a codex
```

범용 설치에는 스킬과 관련 리소스가 포함됩니다. Claude 플러그인의 파일 쓰기 자동 승인 훅은 설치되지 않으며, Codex 자체 권한 설정을 따릅니다. [원본 설치·권한 안내](https://github.com/WillowRyu/agent-handoff#install)

코딩 에이전트를 위한 엄격한 **3단계 핸드오프 워크플로** — `plan` → `execute` → `verify` — 입니다. 디스크 기반 상태(`.handoff/*.md`)를 써서 각 단계를 **새 채팅 / 컨텍스트**에서 실행할 수 있어요. 덕분에 검증·코드리뷰가 같은 에이전트가 자기 작업을 자평하는 게 아니라 깨끗한 컨텍스트에서 이뤄집니다. 다단계 플랜과 병렬 서브에이전트 실행을 지원합니다.

- **스킬:** `setup-handoff`, `plan`, `execute`, `verify`
- **소스 & 전체 문서:** [github.com/WillowRyu/agent-handoff](https://github.com/WillowRyu/agent-handoff) — 자체 레포에 있으며 여기서는 참조로 포함됩니다.

### `study-coding-mode`

Claude Code:

```
/plugin install study-coding-mode@willow
```

Codex: 위에서 마켓플레이스를 추가한 뒤 `codex plugin add study-coding-mode@willow`로 설치합니다.

**직접 타이핑하며 배우는 튜터 모드.** AI가 최적의 코드를 *대신* 써주는 대신 튜터가 됩니다: *왜* 그렇게 하는지 먼저 설명하고, 한 번에 한 단계씩 **직접 타이핑**하도록 넘겨주고, 당신이 친 코드를 검증하고, 진행하면서 아키텍처·패턴·용어를 선제적으로 알려줍니다. 완성된 코드를 받기만 하는 게 아니라 — 만드는 걸 실제로 이해하고 판단하고 싶을 때 쓰세요.

**진행 루프:**

1. 작업을 가장 작은 *학습 단위*로 쪼개고 로드맵을 공유합니다 (그 순서인 이유까지).
2. 각 단계: **왜**를 먼저 설명 → 정확한 작은 코드를 **타이핑**하라고 넘김 → **당신이 친 코드를 검증** → 핵심 결정 지점에서 **더 깊게 볼 주제 2~4개**를 제시.
3. 언제든 질문 가능 — 기본은 터미널 표·코드, 크거나 시각적인 주제는 **styled HTML 설명기**.

**코드 경계:** 의미 있는 코드는 당신이 타이핑하고, AI는 요청 시 순수 보일러플레이트/설정만 채웁니다. 절대 몰래 대신 작성하지 않습니다.

**Claude Code에서 켜고 / 끄기:**

```
/study-coding-mode:toggle            # 켜기 / 끄기 토글
/study-coding-mode:toggle junior     # 레벨 지정해서 켜기: junior | mid | senior
/study-coding-mode:toggle status     # 상태 확인
```

**Codex에서는** `$`를 입력하고 `study-coding-mode:study-coding-mode`를 선택하세요. 아래 예시에서는 선택한 스킬을 `$study-coding-mode`로 줄여 표기합니다. 단독 설치 시에는 접두사 없는 이름을 사용합니다.

```text
$study-coding-mode                  # 켜기 / 끄기 토글
$study-coding-mode on               # 기존 레벨을 유지하며 켜기
$study-coding-mode junior           # 레벨 지정: junior | mid | senior
$study-coding-mode status           # 상태만 확인
$study-coding-mode off              # 종료
```

…또는 *"스터디 코딩 모드"* / *"학습하면서 만들자, 내가 칠게"*처럼 말로 해도 됩니다. 말로 모드를 켜면 기존 레벨을 유지합니다. **티칭 레벨**은 `junior`(기본; 용어를 쉬운 정의와 비유로 설명), `mid`, `senior` 중 선택하고, 도중에도 *"더 쉽게 설명해줘"*, *"시니어로 바꿔줘"*처럼 변경할 수 있습니다. 일반적인 설명 요청만으로 모드를 켜지는 않습니다.

전체 플러그인의 `UserPromptSubmit` 훅이 이후 프롬프트마다 활성 모드를 다시 주입하므로, 컨텍스트 요약 이후에도 끄기 전까지 이어집니다. 두 도구는 기존 호환성을 위해 **세션 작업 디렉터리**의 `.claude/study-coding-mode` 파일을 함께 사용합니다. 같은 디렉터리에서 도구를 바꿔도 모드와 레벨이 유지됩니다. 이 로컬 상태 파일은 커밋하지 마세요. `scripts/`를 포함한 스킬 디렉터리를 단독 설치하면 모드 제어는 가능하지만 알림 훅은 설치되지 않습니다. 컨텍스트가 사라지면 `$study-coding-mode on`으로 저장된 레벨에서 재개하세요. 인자 없이 호출하면 켜져 있던 모드를 끄게 됩니다. `SKILL.md` 파일만 복사하면 제어 스크립트가 빠지므로 정상 작동하지 않습니다.

### `command-code-delegate`

Claude Code:

```
/plugin install command-code-delegate@willow
```

Codex: 위에서 마켓플레이스를 추가한 뒤 `codex plugin add command-code-delegate@willow`로 설치하고, `$`를 입력해 네임스페이스가 붙은 스킬 `command-code-delegate:command-code-delegate`를 선택하세요 (단독 설치 시에는 접두사 없는 이름을 사용합니다).

**코드 구현과 테스트 작성·실행, 빌드·린트·타입 검사**를 기본적으로(완전한 기능과 복잡한 작업까지) **설정된 Command Code CLI 작업자**(`cmd -p`)에게 위임하고, **메인 모델은 요구사항·기획·설계 판단·작업 분할·최종 독립 검증을 담당**합니다. 메인 모델은 복잡한 작업을 범위가 명확한 작업 단위로 나눠 위임하고, 최종 수락을 위해 코드를 열람하거나 결정적 확인 실행을 직접 할 수 있지만 작업자의 전체 검사 세트를 상시 중복하지는 않습니다. 작업자는 구현 → 자체 diff 검토 → 관련 검증 실행 → 결함 수정 → 재검증을 마친 뒤에야 최종 결과를 인계하고, 아래 micro-edit 예외를 벗어난 후속 수정·재검증은 다시 작업자에게 맡깁니다.

- **역할 분담:** 메인 모델이 목적·요구사항·설계·수정 허용 범위·완료 기준·검증·테스트 전략을 정하고 복잡한 작업을 범위가 명확한 작업 단위로 나누며, 작업자가 구현과 자체 검증을 수행하고, 다시 메인 모델이 최종 diff를 독립 리뷰합니다. 작업자가 재량으로 해석할 수 없는 중요한 설계 모호성을 만나면 스스로 결정하지 않고 근거와 선택지를 제시해 에스컬레이션하고, 메인 모델이 결정하면 그에 따라 계속 진행합니다. 작업자의 자체 검증만으로 끝내지 말고, micro-edit 예외를 벗어난 후속 수정과 재검증은 작업자에게 되돌립니다. 사용자가 명시적으로 지시하면 이 분담을 언제든 덮어쓸 수 있습니다.
- **micro-edit 예외:** 메인 모델이 직접 처리할 수 있는 것은 명백한 micro-edit뿐입니다 — 단일 파일의 국소 변경(또는 의미가 동일한 기계적 반복 변경)이고 수정 위치와 기대 diff가 이미 확정되어 탐색·진단·설계 판단이 필요 없으며, 새로운 동작·비즈니스 로직·테스트 설계가 없고, API·스키마·DB·마이그레이션·인증·보안·권한·결제·의료데이터·인프라·동시성·비동기·상태·캐시·의존성·생성 코드 변경이 아니며, 병렬 편집·사용자 변경과 충돌할 위험이 없어야 합니다. 변경 줄 수는 보조 지표일 뿐 자격 조건이나 자동 허용 근거가 아니며, 불확실하거나 범위가 커지거나 두 번째 논리 변경이 드러나면 위임합니다. [전체 기준은 스킬](plugins/command-code-delegate/skills/command-code-delegate/SKILL.md)을 참고하세요.
- **실행 설정:** 작업자는 `cmd -p --output-format json`에 작업에 맞는 `--max-turns`를 붙여 비대화형 실행합니다. 모델·추론 강도·권한 모드는 이번 요청 → 적용되는 개인·프로젝트 지침 → 기존 Command Code 설정 순으로 정합니다. 모델이나 추론 강도를 지정하지 않으면 `--model`/`--effort`를 생략해 CLI 기본값을 따르며, 값을 임의로 만들거나 지속 설정을 조용히 바꾸지 않습니다. 권한 모드를 강제하지 않고 CLI 설정을 따르며, `--yolo`는 사용자가 이미 명시적으로 허용한 경우에만 추가합니다.
- **사용자 설정:** 명시하지 않은 항목은 Command Code 설정과 CLI 기본값을 따르므로, 개인 기본값(직접 지침에 두는 특정 모델·추론 강도 등)은 스킬에 고정하지 않고 그 실행에서 존중됩니다.
- **위임을 기본값으로 만들기:** 한 번의 위임이 이후 작업의 에이전트 동작을 바꾸지는 않습니다. 지속적인 기본 위임은 사용자가 별도로 지시해야 합니다 (예: *"모든 구현과 테스트는 기본적으로 Command Code에 위임하고, 너는 기획과 리뷰에 집중해"*).
- **실행 로그와 세션:** 각 작업자 실행은 NDJSON 이벤트 스트림과 stderr를 실행별 로그 파일에 저장해 전체 출력이 메인 컨텍스트로 흘러들지 않게 합니다. 완료 후 메인 모델은 마지막 `result` 레코드(`subtype`, `sessionId`, `stopReason`, `usage`, `durationMs`, `finalText`)와 종료 코드를 확인하고, CLI가 실제로 반환한 `sessionId`와 로그 경로를 기록하며 CLI가 반환하기 전에 ID를 가정하지 않습니다. 같은 기능의 후속 수정은 컨텍스트가 유효한 동안 `cmd -p --resume <sessionId>`로 그 세션을 명시적으로 재개하고, 설계가 크게 바뀌었거나 컨텍스트가 오래됐으면 현재 상태를 정리한 간결한 핸드오프로 새 세션을 만듭니다. `usage`가 없으면 알 수 없음(unknown)으로 보고하고 비교 측정 없이 토큰 절감을 주장하지 않습니다.
- **작업자 인계:** 작업자는 상태, 변경 파일, 실제 검증 명령과 종료 코드·결과 요약, 증거 로그 경로, 미해결 항목을 보고합니다. 비용·시간·재작업은 실제로 측정된 경우에만 보고합니다.

**다른 PC에서 작업자를 실행할 때:** 위임을 실제로 실행하는 머신에는 이 스킬이 설치하지 않는 자체 준비물이 필요합니다 — `PATH`에 있는 Command Code CLI **`cmd`**, **Node.js 22 이상**(디렉터리별 설정이 Node 20을 선택하면 해당 호출의 `PATH` 앞에 Node 22 이상 bin 디렉터리를 지정), 그리고 선택한 모델에 접근할 수 있는 인증된 Command Code 계정(`cmd login`으로 로그인)입니다. 이 스킬/플러그인을 설치해도 CLI 설치, 인증, 개인 전역 `AGENTS.md` 지침 복사는 이뤄지지 않습니다. 그것들은 해당 머신에 있으며 거기서 따로 설정해야 합니다. CLI는 공식 배포 경로로 설치하고 위임 전에 `cmd --version`을 확인하세요.

### `ambitious-prompt`

- **Claude Code:**
  ```
  /plugin install ambitious-prompt@willow
  ```
- **Codex:** 위에서 마켓플레이스를 추가한 뒤 `codex plugin add ambitious-prompt@willow`로 설치하고, `$`를 입력해 `ambitious-prompt:ambitious-prompt`를 선택하세요.
- **Antigravity (App / IDE / CLI):**
  ```bash
  agy plugin install https://github.com/WillowRyu/skills/tree/main/plugins/ambitious-prompt
  ```
  또는 `plugins/ambitious-prompt`를 `~/.gemini/config/plugins/ambitious-prompt`(전역)나 `.agents/plugins/ambitious-prompt`(워크스페이스)에 복사하거나 `npx skills`로 설치하세요.
- **Gemini CLI:**
  ```bash
  gemini skills install https://github.com/WillowRyu/skills.git --path plugins/ambitious-prompt/skills/ambitious-prompt
  ```
  로컬 체크아웃에서는 `gemini extensions install ./plugins/ambitious-prompt`(또는 `gemini extensions link ./plugins/ambitious-prompt`)도 지원합니다.
- **그 외 코딩 에이전트 (Cursor, Windsurf, Copilot, OpenCode 등):**
  ```bash
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g
  ```
- **그 외 모든 모델 (ChatGPT, Claude.ai, Gemini 웹, DeepSeek, 로컬 LLM, API):** [`plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md`](plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md)의 `---` frontmatter 아래 본문을 시스템 프롬프트·프로젝트/Gem 지침에 넣거나 대화창에 붙여넣고 이어서 작업 초안을 입력하세요.

**작업을 시작하기 전에 요청의 야심 수준을 끌어올립니다.** 사람은 보통 "가능하다고 믿는 범위"에 맞춰 작업 단계를 추측해서 모델에게 넘깁니다. 이 스킬은 요청 뒤에 있는 실제 목표를 찾고, 가장 효과가 큰 축으로 요청을 다시 씁니다. Felix Rieseberg의 [How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)를 기반으로 합니다.

- **Altitude(고도)** — 작업이 아니라 결과를 요청합니다 (*"이 크래시 고쳐줘"* → *"앱을 크래시 없는 상태로 유지해줘"*).
- **Depth(깊이)** — 그 분야 최고 전문가가 하는 방식으로 합니다: 원자료, 실제 도구, 높은 목표치, 외부 검증.
- **Range(범위)** — 다른 분야의 방법을 가져옵니다. 역할극이 아니라 절차로 가져옵니다.

결과물은 보수적인 것부터 과감한 것까지 **3단계 사다리**로 된, 그대로 붙여넣어 쓸 수 있는 프롬프트입니다. 단계마다 필요한 데이터·도구와 외부 검증 수단이 함께 나옵니다. 단계를 고르면 스킬이 그 단계를 실행합니다. 사소한 작업이면 그렇다고 말하고 요청대로 처리합니다.

**사용 방법:**

1. 시키려던 작업이나 프롬프트를 그대로 말합니다. 예: *"에이전트한테 '검색 엔드포인트 최적화해줘'라고 시키려는데, 이 프롬프트 개선해줘."* *"더 야심차게 해줘"*, *"이 프롬프트 개선해줘"*, *"더 큰 버전 말고 더 깊은 버전으로"* 같은 표현에 Claude Code, Codex, Antigravity, Gemini CLI 등 Agent Skills 지원 도구에서 스킬이 동작합니다. Claude Code와 Antigravity(App / CLI)에서는 `/ambitious-prompt <작업>`으로 직접 호출할 수 있고, Codex에서는 `$`로 선택합니다. 스킬 로더가 없는 웹 채팅·API에서는 `SKILL.md` 본문을 먼저 붙여넣고 초안을 이어서 입력하세요.
2. 스킬이 추론한 목표, 추천 축, 3단계 프롬프트를 답합니다. 단계마다 완결된 프롬프트와 `Needs`(필요한 데이터·도구·권한), `Judge`(외부 검증 수단)가 붙습니다.
3. 단계를 고릅니다. *"2단계로 실행해줘"*라고 하면 같은 세션에서 실행하고, 프롬프트를 복사해 새 세션이나 다른 에이전트에 붙여넣어도 됩니다. `<...>` 빈칸은 먼저 채우세요. 처음에 맥락(스택, 데이터 위치, 결과를 읽는 사람)을 많이 줄수록 빈칸이 줄어듭니다.

**어느 축이 맞는가:**

| 축 | 맞는 경우 | 안 맞는 경우 |
| --- | --- | --- |
| Altitude | 반복되는 일, 결과를 두고 회의가 열리는 일, 더 큰 목표의 한 단계인 작업 | 창작물, 작업 자체가 목적인 일 |
| Depth | 하나를 정말 잘해야 하고 측정·검증이 가능한 일 | 원자료가 없거나 결과를 검증할 방법이 없는 일 |
| Range | 누군가를 설득하거나 가르치거나 경험하게 하는 결과물 | 좁고 기계적인 작업 |

**알아둘 점:**

- 단계가 올라갈수록 시간과 토큰이 더 들고, 보통 더 많은 접근 권한(원자료, 코드 실행, 트레이싱, 스테이징)이 필요합니다. 스킬은 이를 나열하고 단계 선택은 사용자에게 맡깁니다.
- 과감한 프롬프트는 작업이 다루는 범위를 넓힐 뿐, 에이전트가 묻지 않고 바꿀 수 있는 범위를 넓히지 않습니다. 되돌리기 어렵거나 외부에 영향을 주는 동작은 여전히 승인이 필요합니다.
- 높게 잡은 목표치는 측정한 그대로 보고합니다. 달성하지 못하면 못했다고 보고합니다.
- `plugins/ambitious-prompt/skills/ambitious-prompt/evals/` 아래에 Altitude·Depth·Range 각 1개와 사소한 작업 1개의 테스트 케이스가 있습니다. Claude Code v2.1.269 이상이면 스킬 디렉터리에서 `claude plugin eval . --allow-tools Write,Edit,Bash`로 실행할 수 있습니다(과금되는 모델 실행입니다).

## 새 스킬 추가하기

각 스킬은 `plugins/` 아래 독립 설치형 플러그인으로 들어갑니다.

1. 템플릿 복사:
   ```
   cp -R templates/skill-plugin plugins/<name>
   mv plugins/<name>/skills/skill-name plugins/<name>/skills/<name>
   ```
2. `plugins/<name>/skills/<name>/SKILL.md` 편집 — `name:`, `description:`(트리거 문구 포함) 설정 후 본문 작성.
3. 템플릿에서 복사한 **manifest 파일들**을 편집:
   - `.claude-plugin/plugin.json`: `name`, `description`, `homepage`, `skills`(`["./skills/<name>"]`) 설정.
   - `.codex-plugin/plugin.json`: 이름과 버전을 동일하게 맞추고 메타데이터·`interface` 표시 정보를 설정. `skills`는 `"./skills/"`로 유지.
   - `.antigravity-plugin/plugin.json`: 같은 `name`·`version`으로 맞추고 `displayName`, `description`, `suggestedPrompts`, `homepage` 설정(`skills/`는 자동 탐색).
   - `gemini-extension.json`: 같은 `name`, `version`, `description` 설정(`skills/`는 자동 탐색).
4. `.claude-plugin/marketplace.json`의 `plugins`에 등록:
   ```json
   { "name": "<name>", "description": "<one-line>", "category": "<category>", "source": "./plugins/<name>" }
   ```
5. `.agents/plugins/marketplace.json`의 `plugins`에도 등록:
   ```json
   {
     "name": "<name>",
     "source": { "source": "local", "path": "./plugins/<name>" },
     "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
     "category": "Developer Tools"
   }
   ```
   경로 기준은 저장소 루트입니다. 이 목록은 Codex용이며 Claude용 목록은 별도로 유지합니다.
6. 두 도구에서 설치를 확인한 뒤 커밋·푸시합니다. Claude Code는 `/plugin install <name>@willow`, Codex는 `codex plugin add <name>@willow`로 설치합니다.

플러그인은 Claude **명령**(`commands/`)과 공통 **훅**(`hooks/hooks.json`)도 묶을 수 있습니다. Codex의 제어 명령은 스킬 본문으로 제공합니다. 두 도구 모두 `hooks/hooks.json`을 탐색하고, Codex도 호환용 `CLAUDE_PLUGIN_ROOT`를 제공합니다. 예시는 `study-coding-mode`와 [Codex 패키징 문서](https://developers.openai.com/plugins/build/plugins)를 참고하세요.

## 개발 검증

```bash
node --test tests/*.test.js
```

플러그인 manifest 일관성·스키마 제약(Antigravity, Gemini CLI, `SKILL.md` frontmatter 한도 포함)과 임시 프로젝트에서의 `study-coding-mode` 상태 파일·훅 입출력을 함께 확인합니다. `agy` CLI가 설치되어 있다면 `.antigravity-plugin/plugin.json`이 있는 플러그인에 `agy plugin validate ./plugins/<name>`도 실행할 수 있습니다. `study-coding-mode` 설치 후에는 별도 테스트 프로젝트에서 `on`, `senior`, `status`, 일반 후속 프롬프트, 컨텍스트 요약 후 후속 프롬프트, `off`도 확인하세요. `status`만으로 모드가 켜지지 않고, 스킬을 다시 읽어도 선택한 레벨이 유지되어야 합니다.

## 라이선스

MIT © 2026 WillowRyu
