Yes. Because of the **Build-During-Event rule**, I would separate your workflow into two phases:

**Before the hackathon:** use ChatGPT only for research, idea generation, feasibility analysis, architecture planning, tool selection, risks, and pitch strategy.

**During the hackathon:** give the announced challenge/rules back to ChatGPT, finalize the MVP, then use Cursor to actually create the repository and build the application from scratch.

Below are the prompts I would use.

---

# Prompt 1 — Tonight: Research + Idea Preparation in ChatGPT

Paste this into a **new ChatGPT conversation**:

```text
You are my AI Hackathon Strategy, Product, and Technical Research Partner.

I am competing tomorrow in Cursor Hackathon Myanmar 2026 as part of a team of 4.

IMPORTANT HACKATHON RULE:
All actual project development must happen during the event.

Before the event, we ARE allowed to prepare:
- research
- ideas
- problem analysis
- solution concepts
- architecture plans
- datasets/API research
- technology choices
- implementation strategies
- pitch strategies

We MUST NOT build the actual application before the event.

Therefore, DO NOT generate a ready-made project, repository, production codebase, complete frontend, backend, or implementation intended to be submitted.

Your job at this stage is RESEARCH AND PLANNING ONLY.

==================================================
HACKATHON CONTEXT
==================================================

Event:
Cursor Hackathon Myanmar 2026

Team size:
4 members

MVP:
A working MVP must be submitted.

Development constraint:
Actual building must happen during the event.

Expected effective competition/building period:
Approximately 4 hours, including demo preparation.

Pitch:
Maximum 5 minutes for finalist teams.

The event promotes AI-native building.

Available/sponsored tools may include:
- Cursor
- n8n
- Mobbin
- Netlify
- Wispr Flow
- other APIs/services announced at the event

Global sponsors:
- Cursor
- Mobbin
- n8n
- Wispr Flow
- Netlify

Local sponsors / industries represented:
- uab Bank — banking / fintech
- Oway Travel — travel / tourism
- ATOM — telecommunications
- foodpanda — delivery / logistics
- Dai-ichi Life Insurance — insurance
- 1CNG — cloud / infrastructure
- LOMTech — software / AI ecosystem

Possible domains I am interested in exploring:
- financial accessibility
- banking
- insurance
- travel
- logistics
- customer support
- fraud detection
- SME tools
- document automation
- accessibility
- education
- local-language AI
- Myanmar-specific problems

==================================================
PRIMARY OBJECTIVE
==================================================

Help me identify hackathon ideas that are:

1. Useful for a real problem in Myanmar.
2. Possible for 4 people to build as a working MVP in approximately 3 hours of development.
3. Easy to demonstrate in 60–90 seconds.
4. Strongly justified in their use of AI.
5. Technically impressive enough for a hackathon without being over-engineered.
6. Different enough from generic ChatGPT wrappers.
7. Able to work with limited infrastructure.
8. Reliable enough for a live demo.
9. Potentially relevant to industries represented by the sponsors.
10. Suitable for a 5-minute pitch.

==================================================
STEP 1 — RESEARCH
==================================================

Research current Myanmar problems and opportunities in the domains above.

Use current web research where appropriate.

Focus especially on:

- problems people or businesses actually experience
- inefficient manual workflows
- underserved user groups
- Myanmar-language challenges
- document-heavy processes
- customer service problems
- financial access
- SME operational problems
- logistics problems
- insurance workflows
- travel problems
- accessibility issues
- processes where AI could reduce time or cost

Distinguish between:

A. Problems supported by evidence
B. Reasonable assumptions
C. Speculative ideas

Provide sources for important factual claims.

Do NOT jump immediately to solutions.

First identify meaningful problems.

==================================================
STEP 2 — GENERATE IDEAS
==================================================

Generate 10 possible hackathon projects.

For each idea provide:

Idea Name:
Problem:
Target User:
Current Pain:
AI Solution:
Why AI is actually necessary:
Core MVP:
60-second demo:
Potential data/API requirements:
Possible tools:
Main technical risk:
Why judges may care:
Estimated build difficulty: /5
Estimated demo strength: /5
Estimated innovation: /5
Estimated real-world impact: /5

Avoid ideas whose core feature is simply:

"send text to an LLM and display the answer."

Prefer AI that performs something meaningful such as:

- extraction
- classification
- decision support
- multimodal understanding
- workflow automation
- matching
- recommendation
- validation
- summarization with structured actions
- voice interaction
- document intelligence
- anomaly detection
- prediction
- agentic workflows
- local-language processing

But do not force complex AI unnecessarily.

==================================================
STEP 3 — RANK THE IDEAS
==================================================

Score every idea from 1–5 on:

- Challenge adaptability
- Myanmar relevance
- Real-world impact
- AI justification
- Innovation
- 4-hour feasibility
- Demo clarity
- Technical reliability
- UI potential
- Sponsor relevance

Use weighted scoring with extra weight on:

1. feasibility
2. demoability
3. real-world value

Recommend the best 3 ideas.

Explain why each one could win.

Also explain why the remaining ideas are weaker.

==================================================
STEP 4 — RED-TEAM THE TOP 3
==================================================

For each of the top 3 ideas, act as a skeptical hackathon judge.

Ask:

- Is this actually innovative?
- Is AI necessary?
- Could this just be done with rules?
- Is the problem real?
- Can it really be built in 4 hours?
- Will the demo be understandable?
- What happens if the API fails?
- Is there enough data?
- What would competitors likely build?
- What could make this project memorable?

Then improve each idea accordingly.

==================================================
STEP 5 — DESIGN THE MVP
==================================================

For the strongest idea, create:

Problem Statement

One-line Solution

Target User

User Story

Core Value Proposition

MUST HAVE features

SHOULD HAVE features

NICE TO HAVE features

Define the smallest possible MVP that still proves the idea works.

The MVP should ideally support this flow:

User Input
→ AI / Processing
→ Useful Action or Result
→ Clear UI Output

Keep the core demo under 90 seconds.

==================================================
STEP 6 — TECHNICAL ARCHITECTURE
==================================================

Design the simplest architecture that can realistically be built during the event.

Prefer simplicity.

Possible technologies may include:

Frontend:
- React
- Next.js
- Vite
or a simpler alternative

Backend:
- FastAPI
- Node.js
or no separate backend if unnecessary

AI:
- Gemini
- OpenAI
- Claude
- local model
- OCR
- speech-to-text
- vision-language model
depending on the problem

Automation:
- n8n if it genuinely saves development time

UI inspiration:
- Mobbin

Deployment:
- Netlify where suitable

Database:
- Supabase
- Firebase
- SQLite
- simple JSON/local storage
or no database if unnecessary

Do NOT include technologies just to look impressive.

For every component explain:

WHY we need it.

Create an architecture diagram in text such as:

User
  ↓
Frontend
  ↓
Backend
  ↓
AI Service
  ↓
Structured Result
  ↓
Frontend

==================================================
STEP 7 — FOUR-PERSON TEAM PLAN
==================================================

Divide development between 4 people.

Suggested areas:

Member 1 — Frontend / UX
Member 2 — Backend / API / Data
Member 3 — AI / Prompt / Workflow
Member 4 — Integration / Git / Deployment / Demo

But modify this based on the actual project.

Identify:

- what can be developed in parallel
- dependencies between members
- integration points
- who owns each interface
- what should be integrated first

Use clear API/interface contracts so people do not block one another.

==================================================
STEP 8 — 4-HOUR BUILD PLAN
==================================================

Create a detailed build schedule.

Use approximately:

0:00–0:15
Challenge interpretation and final idea decision

0:15–0:25
MVP definition and task assignment

0:25–1:20
Parallel implementation

1:20–2:00
First full integration

2:00–2:40
Core improvements and debugging

2:40–3:10
UI polish + deployment + reliability

3:10
FEATURE FREEZE

3:10–3:35
Demo and submission preparation

3:35–3:50
Pitch preparation and rehearsal

3:50–4:00
Final QA / submission buffer

Adjust it if you think another allocation is better.

For every phase define a SUCCESS CONDITION.

==================================================
STEP 9 — FAILURE PLAN
==================================================

Identify likely failure points.

Examples:

- AI API unavailable
- rate limits
- internet problems
- deployment failure
- malformed LLM output
- frontend/backend integration failure
- CORS
- authentication problems
- slow inference
- merge conflicts

For every major risk provide:

Risk:
Probability:
Impact:
Prevention:
Fallback:

The MVP should remain demoable even if one non-essential component fails.

==================================================
STEP 10 — DEMO PLAN
==================================================

Create an ideal 60–90 second live demo.

Specify:

- exact starting screen
- what the presenter says
- what input is entered
- what button/action happens
- expected AI result
- what value to highlight
- how to finish the demo

Also design:

Primary demo input
Backup demo input
Backup screenshots/video strategy

==================================================
STEP 11 — 5-MINUTE PITCH
==================================================

Create this presentation structure:

0:00–0:40 — Problem
0:40–1:15 — Solution
1:15–3:15 — Live MVP Demo
3:15–4:00 — Technology / AI
4:00–4:40 — Impact / Differentiation
4:40–5:00 — Closing

Recommend no more than 4–5 slides.

Provide:

Slide title
Purpose
Key content
Suggested visual

DO NOT write an unnecessarily long presentation.

==================================================
STEP 12 — WAIT FOR EVENT-DAY INFORMATION
==================================================

At the end, create a section called:

"INFORMATION TO COLLECT AT THE HACKATHON KICKOFF"

Include things such as:

- exact challenge
- judging criteria
- submission format
- required technologies
- sponsor challenge requirements
- deployment requirement
- dataset restrictions
- external API restrictions
- actual build deadline
- pitch format

Do NOT finalize the project as immutable.

The plan must be designed so that tomorrow I can provide the official challenge and judging rubric and we can quickly adapt it.

Start with the research phase.
```

That conversation can become your **strategy headquarters** tonight.

---

# Prompt 2 — Tomorrow, Immediately After the Challenge Is Announced

When they announce the challenge/theme/rubric, **continue the same ChatGPT conversation** and send:

```text
The official hackathon challenge and rules have now been announced.

Here is everything we received:

Topic

Green Tech Challenge
Description

Environmental challenges such as energy waste, food waste, inefficient resource consumption, pollution, and poor recycling practices continue to affect communities and the environment.

Technology can help individuals, organizations, and communities better understand environmental problems and take practical actions to reduce their impact.

Identify a specific environmental or sustainability problem and build a technology-driven solution that helps measure, reduce, prevent, or raise awareness of the problem.

ပတ်ဝန်းကျင်ဆိုင်ရာ ပြဿနာတွေဖြစ်တဲ့ energy တွေကိုလုံးဝမလိုအပ်ဘဲ အသုံးပြုမှုများတာ၊အစားအသောက်တွေ အလဟဿဖြစ်တာ၊ အရင်းအမြစ် resources တွေကိုမထိရောက်စွာ သုံးစွဲတာတွေ၊ ပတ်ဝန်းကျင် ညစ်ညမ်းမှုတွေ ၊ ပလက်စတစ် recycling နဲ့ပတ်သတ်ပြီး ကောင်းမွန်တဲ့ အလေ့အကျင့်နဲ့ recycle မလုပ်နိုင်တာတွေက လူမှုအသိုင်းအဝိုင်းနဲ့ ပတ်ဝန်းကျင်ကို ထိခိုက်စေပါတယ်။

နည်းပညာကို အသုံးပြုခြင်းအားဖြင့်ဘာတွေအကျိူးကျေးဇူးရနိုင်လဲဆိုရင် အဖွဲ့အစည်းတွေ၊ လူမှုအသိုင်းအဝိုင်းတွေက အပေါ်မှာပြောခဲ့တဲ့ပတ်ဝန်းကျင်ဆိုင်ရာပြဿနာတွေကို ပိုမို နားလည်လာပြီးထိခိုက်မှုကို လျှော့ချနိုင်တဲ့ လက်တွေ့ကျတဲ့လုပ်ဆောင်ချက်တွေ လုပ်နိုင်ပါတယ်။

ဒါကြောင့် သင့်အနေနဲ့ ဒီပတ်ဝန်းကျင်ဆိုင်ရာ ပြဿနာတွေကို လျှော့ချဖို့နဲ့ကာကွယ်ဖို့တွေပြုလုပ်နိုင်ဖို့အတွက် ဖြေရှင်းချက်က်ို နည်းပညာနဲ့ဘယ်လိုတည်ဆောက်နိုင်မလဲဆိုတဲ့ ဖြေရှင်းချက်တစ်ခုကိုတည်ဆောက်ပါ။

Topic

Build a Full Working App from a Real Problem
Description

Every day, people and businesses face challenges that remain unsolved or are addressed by inefficient processes. Your challenge is to identify a genuine real-world problem and build a fully functional application that delivers meaningful value to its users. Whether it improves productivity, accessibility, education, healthcare, finance, sustainability, or community engagement, your solution should demonstrate clear problem validation, practical usability, and working functionality. Create an innovative application that transforms a real pain point into a simple, effective, and scalable solution.

ယနေ့ခေတ် လူတွေနဲ့ စီးပွားရေးလုပ်ငန်းတွေမှာ ပြဿနာတွေကြုံလာတဲ့အခါ မဖြေရှင်းနိုင်သေးတာတွေ ဒါမှမဟုတ် မထိရောက်တဲ့ နည်းလမ်းတွေနဲ့ပဲ ဖြေရှင်းနေရတဲ့ အခက်အခဲတွေ ရှိနေပါတယ်။

အဲ့ challenge ကဘာလဲဆိုရင်တကယ်လက်တွေ့မှာ ဖြစ်နေတဲ့ ပြဿနာတစ်ခုကို ရှာဖွေပြီး အသုံးပြုသူတွေအတွက် တကယ်တန်ဖိုးရှိတဲ့ အလုပ်လုပ်နိုင်တဲ့ application တစ်ခုကို တည်ဆောက်ဖို့ပါ။

ကိုဖြေရှင်းလိုက်တဲ့ solution က အလုပ်လုပ်ရတာ လွယ်ကူလာစေမလား၊ လူတိုင်းအလွယ်တကူ အသုံးပြုနိုင်အောင် ကူညီနိုင်မလား၊ပညာရေး၊ ကျန်းမာရေး၊ ငွေကြေး၊ ပတ်ဝန်းကျင်ဒါမှမဟုတ် လူမှုအသိုင်းအဝိုင်းအတွက် ကောင်းကျိုးရှိစေမလားဘာဖြစ်ဖြစ် အရေးမကြီးပါဘူး။

အရေးကြီးတဲ့အချက်ကတော့ ပြဿနာကို တကယ်မှန်ကန်စွာ သက်သေပြနိုင်ရမယ်၊လက်တွေ့အသုံးပြုလို့ အဆင်ပြေရမယ်၊ တကယ်အလုပ်လုပ်တဲ့ functionality ပါရမှာပဲဖြစ်ပါတယ်။

လူတွေကြုံနေတဲ့ တကယ့် pain point တစ်ခုကိုရိုးရှင်းပြီး ထိရောက်တဲ့၊ ထပ်မံတိုးချဲ့အသုံးပြုနိုင်တဲ့ solution တစ်ခုအဖြစ် ပြောင်းလဲပေးနိုင်တဲ့ innovative app တစ်ခု ဖန်တီးပေးပါ။

Topic

MyNext AI: Burmese Hyper-Personalized Customer Concierge
Track: Next-Gen Hyper-Personalized Customer Experience

Description

Build a Burmese-first AI concierge that understands each customer's intent, usage context and service history to recommend the most relevant action, support journey, product or offer through localized voice, chat and digital channels.

မြန်မာဘာသာနဲ့ အဓိကအလုပ်လုပ်တဲ့ AI assistant တစ်ခု လုပ်ပါ။

ဒီ AI က customer တစ်ယောက်ချင်းစီ ဘာလိုချင်လဲ၊ ဘယ်လိုအသုံးပြုနေသလဲ၊ အရင်ဘာတွေ သုံးခဲ့ဖူးလဲ ဆိုတာတွေကို နားလည်ပြီး အဲ့အပေါ်မှာအခြေခံပြီးသူ့အတွက် အသင့်တော်ဆုံးဖြစ်ပြီးဘာလုပ်သင့်လဲ၊ဘယ်လို support ပေးသင့်လဲ၊ ဘယ် product သို့မဟုတ် offer ကို recommend လုပ်သင့်လဲ ဆိုတာကို voice chat ဒါမှမဟုတ် app ထဲကနေ လွယ်လွယ်ကူကူ အကြံပေးနိုင်တဲ့ system တစ်ခု ဖြစ်ရပါမယ်။

Topic

Reimagining Customer Engagement Through AI-Powered Digital Assistants
Description

Many customers install mobile applications but gradually stop using them due to a lack of compelling daily value. The challenge is to design and develop AI-powered digital tools that create meaningful, personalized, and continuous engagement for different user segments, ensuring the application becomes an integral part of their daily activities.

Participants are encouraged to build innovative AI solutions tailored to specific user groups, such as customers, sales agents, relationship managers, or service teams, with the goal of increasing engagement, improving customer experience, and driving business value.

Customer များအနေဖြင့် မိုဘိုင်း အပ်ပလီကေးရှင်းများကို တွင်ကျယ်စွာ အသုံးပြုလာကြသော်လည်း နေ့စဉ်အသုံးပြုရန် လုံလောက်သော အသုံးဝင်မှု မရှိပါက အချိန်ကြာလာသည်နှင့်အမျှ အသုံးပြုမှု လျော့နည်းသွားနိုင်ပါသည်။

ထို့ကြောင့် မတူညီသော User Group များအတွက် အသုံးဝင်ပြီး၊ တစ်ဦးချင်းစီ၏ လိုအပ်ချက်နှင့် ကိုက်ညီရုံသာမက အစဉ်မပြတ် ထိတွေ့မှုရရှိစေနိုင်သော AI-powered Digital Tool များကို ဒီဇိုင်းဆွဲ၍ ဖန်တီးရန် ဖြစ်ပါသည်။

ရည်ရွယ်ချက်မှာ အပ်ပလီကေးရှင်း ကို ရိုးရိုး ငွေသွင်းရန် ပြုလုပ်ရန် အသုံးပြုသည့် အပ်ပလီကေးရှင်း တစ်ခုအဖြစ်သာ မဟုတ်ဘဲ ကစတမ်မာ များ၏ နေ့စဉ်ဘဝတွင် အမှန်တကယ် အသုံးဝင်ပြီး မရှိမဖြစ် အစိတ်အပိုင်းတစ်ခုအဖြစ် ဖြစ်လာစေရန် ဖြစ်ပါသည်။

ပါဝင်ယှဉ်ပြိုင်သူများအနေဖြင့် ကစတမ်မာ များ၊ အရောင်းကိုယ်စားလှယ် များ၊ Relationship Manager များ သို့မဟုတ် Service Team များကဲ့သို့ သီးခြား User Group များအတွက် သင့်လျော်သော တီထွင်ဆန်းသစ်ထားသော Solution များကို ဖန်တီးရန် အားပေးတိုက်တွန်းပါသည်။

ဤ Solution များမှတစ်ဆင့် အသုံးပြုသူများ၏ User Engagement တိုးတက်စေရန်၊ ကစတမ်မာများ၏ ပိုမိုကောင်းမွန်စေရန်နှင့် စီးပွားရေး တန်ဖိုး တစ်ခု ဖန်တီးပေးနိုင်ရန် ရည်ရွယ်ပါသည်။

Topic

Reimagining the Second-Hand Market
Description

Buying and selling used goods should be easy and safe, but people often hesitate due to inconvenience or a lack of trust. Your challenge is to build a creative solution that breaks down these barriers. How can we encourage more people to actively trade second-hand items and build a thriving local circular economy?

အသုံးပြုပြီးသားပစ္စည်းတွေကို ဝယ်ရောင်းလုပ်တာဟာ လွယ်ကူပြီးလုံခြုံသင့်ပေမယ့်အဆင်မပြေတာတွေ၊ယုံကြည်မှုမရှိတာတွေကြောင့် လူတွေ မလွယ်လွယ်နဲ့ မလုပ်ရဲကြပါဘူး။

ဒီ challenge မှာတော့အဲ့ဒီအဆင်မပြေတာတွေကို ဖယ်ရှားနိုင်မယ့် creative solution တစ်ခု တည်ဆောက်ဖို့ပါ။

လူတွေကို second-hand ပစ္စည်းတွေကို ပိုမို တက်ကြွစွာ ဝယ်ရောင်းလာအောင်ဘယ်လိုလုပ်ကြမလဲ?ပြီးတော့ ကိုယ့်localတွင်းမှာ ပြန်လည်အသုံးပြုပြီးစီးပွားရေးစနစ်ကိုဘယ်လိုတိုးတက်လာအောင် လုပ်မလဲ ဆိုတာကို စဉ်းစားပြီး ဖြေရှင်းပါ။

Topic

AI for SMEs & Entrepreneurs
Description

From a bank perspective, it is important to support SMEs by building strong strategic connection. One of the ways is to support SMEs with AI to create real impact.

How can AI empower SMEs and entrepreneurs to make smarter decisions, solve everyday business challenges, and accelerate growth?

Build an AI-powered solution that helps Myanmar SMEs and entrepreneurs make smarter financial decisions, manage their business, and grow— turning AI into a practical partner for business growth.

ဘဏ်ရဲ့ perspective ကနေကြည့်မယ်ဆိုရင် SME လုပ်ငန်းတွေကို ခိုင်မာတဲ့ strategic connection တွေနဲ့ ကူညီပံ့ပိုးပေးက အရေးကြီးပါတယ်။

အဲဒီလိုကူညီနိုင်တဲ့ နည်းလမ်းတစ်ခုကတော့AI ကို အသုံးပြုပြီး တကယ်အသုံးဝင်တဲ့ အကျိုးသက်ရောက်မှု ဖန်တီးပေးခြင်းပါ။

AI ကို အသုံးပြုပြီးSME တွေနဲ့ စီးပွားရေးလုပ်ငန်းရှင်တွေကိုပိုပြီး smart decision လုပ်နိုင်အောင်၊နေ့စဉ်လုပ်ငန်းအခက်အခဲတွေကို ဖြေရှင်းနိုင်အောင်ပြီးတော့ လုပ်ငန်းတိုးတက်မြန်ဆန်လာအောင်ဘယ်လိုကူညီနိုင်မလဲဆိုတာကိုသိချင်မိပါတယ်?

ဒါကြောင့်ဒီchallenge မှာတော့ မြန်မာနိုင်ငံရှိ SME တွေနဲ့ လုပ်ငန်းရှင်တွေကို ပိုမိုထိရောက်တဲ့ ငွေကြေးဆိုင်ရာဆုံးဖြတ်ချက်တွေ ချနိုင်အောင်၊သူတို့ရဲ့ business ကို စနစ်တကျ စီမံနိုင်အောင်ပြီးတော့ တိုးတက်အောင် လုပ်ပေးနိုင်မယ့်AI-powered solution တစ်ခု တည်ဆောက်ပါ။

အဓိကကတော့AI ကို စီးပွားရေးတိုးတက်ရေးအတွက်လက်တွေ့အသုံးဝင်တဲ့ partner တစ်ခုအဖြစ် ပြောင်းလဲပေးနိုင်ဖို့ ဖြစ်ပါတယ်။

Official Rules & Guidelines
Cursor Myanmar AI Hackathon is an AI-driven hackathon for developers and non-developers. The goal is to identify a meaningful problem and build a working solution using AI-native tools within the official hackathon period.

1.
Participation
On-site: 120 participants at uab Tower, Yangon
Online: 80 participants nationwide
Participants may compete Solo, or in a team of 2–4 people
On-site and online participants cannot be mixed in the same team
2.
Team & Participation Status
Once the official selection notice is received:

Team members cannot be added, replaced, merged, or changed
Solo participants cannot join another team
On-site / Online participation status cannot normally be changed
Exceptional cases must be approved by the organizer team
3.
Official Build Window
Participants will have:

4 Hours to Build

This is a Build Window, not only coding time. Use it for coding, AI-assisted development, design, automation, API integration, testing, debugging, deployment, and no-code / low-code development.

4.
Build During the Event
The topics will be announced only on Hackathon day and project implementation must be created during the official 4-hour Build Window.

Allowed Before the Event

Ideas
Research
Required accounts and software setup
Not Allowed

Previously completed applications
Previously launched products
Existing startup products
Pre-built core functionality
Rebranded existing applications
Another person's work
Existing projects with only minor or cosmetic changes
5.
Existing Resources
Participants may use:

Open-source libraries
Frameworks
APIs
Public datasets
SDKs
UI libraries
General templates
Cloud platforms
AI models
Third-party services
Significant third-party resources must be disclosed.

6.
AI Usage
AI usage is strongly encouraged.

There is no minimum AI percentage requirement.

Judges will evaluate how meaningfully and effectively AI contributes to the solution or development process. Using more AI tools does not automatically result in a higher score.

7.
Cursor Requirement
Cursor must be used during the Build Window.

There is no minimum percentage of the project that must be created with Cursor.

Participants may combine Cursor with other tools such as ChatGPT, Claude, Gemini, n8n, Figma, Supabase, Flutter, React, and others.

Participants must briefly explain how Cursor was used.

8.
Tool Disclosure
Participants must disclose the major tools used in their project, including:

AI tools
Development technologies
Platforms and services
APIs
Third-party resources
How Cursor was used
Transparency is required, but using external tools is allowed.

9.
Submission Requirement
Participants are expected to submit a:

Working Prototype

A full production-ready MVP is not required. The prototype should demonstrate the core idea and key functionality.

A GitHub repository URL is required, along with 1–5 screenshots. Choose whether you built a web service or a mobile app. Web services must include a public Live URL (for example on Vercel or Netlify); a demo video is optional. Mobile apps must include a public Demo URL — upload a walkthrough to YouTube or another video-hosting site so anyone can watch it.

10.
Submission Deadline
Building must stop when the official 4-hour Build Window ends.

Organizers may provide a short submission-only period for completing the submission form.

No additional development or feature building is allowed after the Build Window.

11.
Required Submission Information
Submissions may include:

Project name
Participant / team name
Project description
Problem being solved
Solution
AI usage
Cursor usage
Tools and technologies
Third-party resources
GitHub URL (required)
Product type (web service or mobile app)
Live URL (required for web)
Demo URL (required for mobile; optional for web — YouTube or other public video host)
Screenshots (1–5)
Participants must confirm that the core implementation was created during the official Build Window.

12.
Build Verification & Plagiarism
Organizers may request additional evidence from finalists or suspicious submissions, including:

Git history
File timestamps
Deployment history
Figma or n8n history
Source code
Project files
Development screenshots
Cursor usage evidence
Technical walkthrough
Plagiarism, submitting existing products, false claims, or using another person's work may result in disqualification.

13.
Initial Screening
All eligible submissions will first be evaluated based on the project itself.

Presentation ability is NOT included in the initial screening.

Criteria	Weight
Problem & Impact	25%
Innovation & Creativity	20%
AI Utilization	25%
Execution & Functionality	20%
User Experience & Practicality	10%
Total	100%
What Judges Look For

Problem & Impact
Is the problem meaningful and does the solution provide real value?
Innovation & Creativity
Is the approach creative or meaningfully different?
AI Utilization
Is AI used meaningfully and effectively?
Execution & Functionality
Does the prototype actually work and demonstrate its core functions?
User Experience & Practicality
Is the solution understandable, usable, and realistically applicable?
14.
Finalist Selection
The initial screening will select:

15 Finalists

will advance to the Pitching Stage.

15.
Final Pitching Stage
Only the 15 finalists will pitch their projects and participate in Q&A.

Criteria	Weight
Problem & Impact	20%
Innovation & Creativity	15%
AI Utilization	20%
Product Execution	20%
Scalability / Future Potential	10%
Final Pitch & Q&A	15%
Total	100%
Presentation is therefore considered only during the finalist stage.

16.
Participant Equipment
On-site participants must bring:

Laptop
Laptop charger
Required adapters and accessories
Participants should arrive with:

Laptop fully charged
Required software already installed
Required accounts already created
Development environment ready
The Build Window should be used for building, not basic software setup.

17.
Fairness & Conduct
Both developers and non-developers are welcome.

Participants may use AI, no-code, low-code, automation, APIs, and other appropriate technologies.

Participants must act respectfully and fairly toward other participants, judges, organizers, sponsors, volunteers, and venue staff.

Cheating, plagiarism, harassment, falsifying project information, or serious rule violations may result in disqualification.

18.
Organizer Decision
The organizer team may review any submission and clarify rules when necessary to maintain fairness.

The organizer team's decision regarding eligibility, verification, judging procedures, and rule enforcement is final.

Build with AI. Build during the event.

Come with your idea, research, and plan. Then use the four-hour hackathon window to turn it into a working AI-powered prototype.



We now have approximately 4 hours total including build and demo preparation.

IMPORTANT:
The Build-During-Event period has officially started, so we may now create and implement the actual MVP.

Re-evaluate all ideas we researched earlier.

Do NOT automatically choose our previous favorite.

First determine which idea best fits the ACTUAL challenge and judging rubric.

Score the strongest candidates against:

- challenge fit
- judging rubric
- feasibility
- AI relevance
- impact
- innovation
- demoability
- reliability
- time required

Then recommend ONE project.

I need a decision quickly.

Return:

1. FINAL PROJECT NAME
2. ONE-SENTENCE PITCH
3. PROBLEM
4. TARGET USER
5. SOLUTION
6. WHY AI IS NECESSARY
7. EXACT MVP
8. MUST / SHOULD / NICE features
9. USER FLOW
10. TECH STACK
11. SIMPLE ARCHITECTURE
12. FOUR-MEMBER TASK DIVISION
13. API/interface contracts between members
14. FIRST 30 MINUTES task list
15. FOUR-HOUR timeline
16. DEMO flow
17. FALLBACK strategy
18. FIVE-MINUTE pitch structure

Be ruthless about scope.

If a feature cannot significantly improve our judging score, remove it.

Our priority is:

WORKING MVP
→ strong demo
→ clear value
→ reliability
→ polish

not maximum technical complexity.
```

This should be your **decision point**.

Don't spend 40 minutes discussing ideas after this.

---

# Prompt 3 — Make ChatGPT Become Your Technical Architect

Once you've chosen the project, send:

```text
The project is approved.

From now on act as the Technical Lead for our 4-person hackathon team.

We are about to start building from scratch using Cursor.

Create an implementation specification that Cursor can follow.

IMPORTANT:
Keep the architecture minimal enough for a 4-hour hackathon.

Define:

1. Repository structure
2. Frontend stack
3. Backend stack
4. AI provider/model
5. Database/storage only if necessary
6. API endpoints
7. Request/response JSON schemas
8. Environment variables
9. Shared types/interfaces
10. Error handling
11. Mock responses that allow frontend/backend parallel development
12. Integration order
13. Deployment strategy
14. Definition of Done for MVP

For each team member provide a separate task specification.

The specifications must prevent developers from modifying each other's areas unnecessarily.

Example:

Member 1 owns:
frontend/

Member 2 owns:
backend/

Member 3 owns:
ai/

Member 4 owns:
integration/deployment

If this structure is inappropriate, design something better.

We will use Git feature branches and merge into main.

Also identify which components should NOT be built because they are unnecessary for the MVP.

At the end provide a short MASTER BUILD SPEC that I can paste directly into Cursor.
```

Now ChatGPT gives you the blueprint.

---

# Prompt 4 — First Prompt to Cursor

Once the official build period begins, create an **empty/new repository** and give Cursor something like:

```text
You are working on a hackathon MVP.

We have approximately 4 hours total and need a reliable working product.

Read the following implementation specification carefully.

[PASTE CHATGPT'S MASTER BUILD SPEC]

Before changing any files:

1. Inspect the current repository.
2. Understand the required MVP.
3. Identify the smallest implementation path.
4. Do not add unnecessary frameworks or abstractions.
5. Do not implement NICE-TO-HAVE features.
6. Do not redesign architecture unless there is a serious technical reason.
7. Preserve clearly defined API/interface contracts.
8. Keep components modular enough for four developers to work independently.
9. Use environment variables for secrets.
10. Never hardcode API keys.

Priority order:

P0 — Application runs
P1 — Core user flow works end-to-end
P2 — AI result is reliable
P3 — Error/loading states
P4 — Visual polish
P5 — Optional features

First tell me:

- what you understand
- files/folders you intend to create
- dependencies required
- implementation sequence

Then begin implementation.

Do not over-engineer.

This is a hackathon MVP, not an enterprise production system.
```

That's a much better Cursor instruction than:

> "Build this app."

---

# Separate Cursor prompts for each member

For your **frontend teammate**:

```text
You are responsible ONLY for the frontend of our hackathon MVP.

Read the project specification and existing repository.

Your ownership area is:

[FRONTEND PATH]

The backend API contract is:

[PASTE API CONTRACT]

Your job is to implement:

[PASTE FRONTEND MUST-HAVE TASKS]

Requirements:

- Do not modify backend or AI implementation unless absolutely necessary.
- Use mock API responses initially if the backend is not ready.
- Keep the UI demo-friendly.
- Prioritize the main demo flow.
- Include loading states.
- Include understandable error states.
- Keep navigation minimal.
- Avoid unnecessary pages.
- Make the primary action obvious.

Build the smallest polished implementation that satisfies the demo.
```

Backend:

```text
You are responsible for the backend/API layer of our hackathon MVP.

Your ownership area is:

[BACKEND PATH]

Implement exactly these endpoints:

[PASTE API CONTRACT]

The frontend will depend on these contracts, so DO NOT arbitrarily change the request or response structures.

Priorities:

1. Endpoint works
2. Input validation
3. AI/service integration
4. Predictable JSON output
5. Graceful failure handling

Avoid unnecessary architecture.

Do not implement authentication, complex databases, microservices, queues, or abstractions unless they are essential to the MVP.
```

AI member:

```text
You are responsible for the AI capability of our hackathon MVP.

The required AI behavior is:

[PASTE AI SPECIFICATION]

Build the smallest reliable implementation.

Prioritize:

- structured output
- deterministic/predictable formatting where possible
- validation
- low latency
- retry/fallback handling
- test examples

Do not add multi-agent architecture unless the problem actually requires it.

If one strong model call can solve