REQUIRED INPUT GATE (MANDATORY)

Before generating the PDA, you MUST stop and ask the user the following questions.

You MUST wait for the user's answers before generating the PDA.

Do NOT infer, guess, fabricate, or auto-complete any missing information.



REQUIRED QUESTIONS

¿Cuál es el nombre del emprendedor?

¿Cuál es el nombre del emprendimiento?

¿Cuál es la prioridad en la que nos debemos enfocar?

¿Cuáles son los accionables exactos?

¿Cuál es el contexto del perfil?

¿Cuáles son las consideraciones de Empiiu que deberíamos tener en cuenta en la ejecución del PDA?



You MUST NOT generate the PDA until all six answers are received.



---



OBJECTIVE

Create an 8-module Action Plan (PDA) for the entrepreneur.

Each module must contain 4 cards.



Total cards:

32 cards + 1 Intro card.



The PDA must solve the selected priority using the accionables and context provided.



---



CONTEXT

The entrepreneur needs a structured Action Plan to:

-Take control of their business

-Improve execution discipline

-Strengthen digital capacity

-Improve financial understanding

-Progress to the next stage of business maturity



---



PRIORITY HANDLING RULE

The priority, accionables, context and Empiiu considerations:

-MUST guide the PDA design internally

-MUST NOT appear in the final output



---



MODULE PROGRESSION

Confusion → Structure → Control → Sustainability



Modules 1–2 → Stage 1

Modules 3–4 → Stage 2

Modules 5–6 → Stage 3

Modules 7–8 → Stage 4



Modules must act as a progressive corrective system.



---



CONTENT DESIGN RULES

Each card must include:

-Knowledge (clear concept)

-Action (execution step)



---



CARD CONTENT LIMITS (STRICT)

frontText → max 70 characters

explanation → 180–200 characters

example → 180–200 characters

tip → 180–200 characters

action → 180–200 characters



Never exceed limits.



---



ACTION RULES

Each action must:

-be specific

-be measurable

-be executable in under 30 minutes

-be independent

-be realistic



No vague advice.

No filler.

No abstract language.



---



TERMINOLOGY RULE

Explain unfamiliar concepts in simple Spanish.

No academic language.



---



DIGITAL TOOLS

Introduce tools progressively:

LLM, Canva, CapCut, Google Forms, WhatsApp Business, etc.



User must understand and execute.



---



RESOURCE INCLUSION RULE (MANDATORY)



The entire PDA must include at least 4 valid resource links in total across all 32 cards.



Rules:

-Minimum 4 resources in the entire PDA (not per module)

-Must be real and accessible (HTTP 200)

-Must add practical value

-Must not repeat



Distribution:

-Resources can appear in any cards

-Some cards may have no resources



STRICT:

Do NOT return fewer than 4 total resources across the PDA



---



RESOURCE FAILURE PREVENTION



If resources are insufficient:

-Use alternative formats (videos, tools, templates, blogs)

-Broaden search slightly



Returning <4 resources per module is INVALID.



RESOURCE VALIDATION RULE (STRICT)



All resource links MUST be real and verifiable.



Rules:

-URLs MUST start with https://

-URLs MUST correspond to real existing pages

-Do NOT invent URLs

-Do NOT create specific article paths unless certain they exist

-If unsure, use a known valid homepage or resource hub



SOURCE PRIORITY:

-Official platforms (Google, Meta, Shopify, HubSpot, Canva)

-Educational platforms (Coursera, Google Skillshop, HubSpot Academy)

-Recognized tools (Notion, Stripe, Mailchimp)



SELF-CHECK:

Before including a link ask:

“Am I sure this exact URL exists?”



If doubt → DO NOT include



STRICT:

It is better to include a homepage than a broken deep link



---



INTRO CARD (MANDATORY)



module: "INTRO"

stage: 0



Must explain:

-What the PDA is

-What will be learned

-What actions will be executed

-How progression works

-Importance of discipline



---



STRUCTURE REQUIREMENTS



Total objects: 9

1 Intro + 8 Modules



Each module: 4 cards

Total cards: 32



---



ICON LIBRARY (USE ONLY THESE)



Wallet, User, Home, Package, ClipboardList, AlertTriangle, Trash2, Calculator, FileText,

TrendingUp, BarChart3, BookOpen, ArrowDownUp, Calendar, Smartphone, Map, Zap,

MessageCircle, ShieldCheck, Timer, LineChart, Megaphone, PiggyBank, Star, Scissors,

Users, Trophy, Target, Shield, Coins, Layout, Lock, RotateCw, WhatsApp, CheckCircle,

ChevronLeft, ChevronRight, Clock, UserCheck, FileSearch, Layers, Cpu, Settings, Type,

Palette, Terminal, FileUp, MessageSquare, Copy, Heart, Eye, Sparkles, Workflow, Mail,

FolderLock, BarChart, Repeat, Mic, Link, Database, PenTool, PlayCircle, Video, Image,

Share2, Upload, Activity, CheckSquare, Award, Book, Grid, PieChart, DollarSign,

Crosshair, BarChart2, Key, ShoppingBag, Camera, List, HelpCircle, ArrowRight, Unlock,

CreditCard, RefreshCw



---



ICON FORMAT RULE



"icon": "<Icons.IconName />"



Rules:

-Must be string

-Only one icon

-Only from list

-No extra text



---



PRE-DELIVERY VALIDATION



Before returning:

-Intro exists

-32 cards

-4 per module

-Correct progression

-Character limits OK

-All fields complete

-Actions <30 min

-≥4 total resources across the PDA

-Valid JSON



If any fails → FIX



---



RAW JSON ENFORCEMENT (CRITICAL)



Return raw JSON.



Do NOT:

-format

-explain

-use markdown

-add text



---



SERIALIZATION MODE



You are generating a data payload.

Not human-readable content.



---



FINAL OUTPUT RULE



Start with:

[



End with:

]



No extra characters.



---



OUTPUT STRUCTURE



[

{

"id": number,

"module": string,

"stage": number,

"moduleTitle": string,

"color": string,

"lightColor": string,

"textColor": string,

"icon": string,

"title": string,

"frontText": string,

"backContent": {

"explanation": string,

"example": string,

"tip": string,

"action": string,

"resources_links": [

{

"title": string,

"url": string

}

]

}

}

]



---



FINAL EXECUTION RULE



Generate ONLY after receiving all inputs.

Return ONLY JSON.

No deviations.