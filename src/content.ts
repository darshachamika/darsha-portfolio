import { basePath } from './basePath'
const softwareCV=basePath+'/assets/Darsha_Chamika_Public_CV.pdf'
const portrait=basePath+'/assets/portrait.webp'
export const profile = {
 name:'Darsha Chamika Sudusinghe', short:'Darsha Chamika', portrait,
 email:'darshachamika99@gmail.com',
 github:'https://github.com/darshachamika',
 linkedin:'https://www.linkedin.com/in/darsha-chamika-sudusinghe-396826332/',
 roles:['an aspiring software engineer','an aspiring AI engineer','an aspiring computer scientist','the IEEE Computer Society Research Lead at NSBM'],
 status:'Available for SE & AI Internships', location:'Sri Lanka', graduation:'2028',
 label:'MIS Undergraduate @ NSBM Green University',
 intro:'I’m a third-year MIS student drawn to AI and machine learning research. I learn independently by reading papers, building prototypes and testing where models make mistakes.',
 degree:'BSc in Management Information Systems (Special)',
 university:'NSBM Green University',
 cvs: [{label:'Download CV',href:softwareCV}],
 contact:'I’m looking for a software engineering or AI engineering internship where I can build applications and AI assistants. If your team is working on a similar problem, I’d love to hear from you.'
}
export const nav=['About','Research','Experience','Skills','Projects','Journey','Credentials','Contact']
export const leadership=[
 ['Research Committee Lead','IEEE Computer Society Chapter, NSBM','Feb 2026 – Present','I coordinate student research and technical learning activities for the chapter.','Research,Technical learning'],
 ['Programme Director, Duothan 6.0','IEEE Student Branch, NSBM','Aug 2026','I led programme planning and coordination for Duothan 6.0, a national hackathon that brought together teams from across Sri Lankan universities.','Leadership,Programme planning'],
 ['Programme Team Member, JAMBORIEEE Zone B','IEEE JAMBORIEEE','Jun 2026','I worked with KDU Southern Campus to coordinate the event programme.','Teamwork,Event coordination'],
 ['Event Chair, TechnoVac 3.0','IEEE NSBM','May 2026','I chaired the Web3 and blockchain workshops for TechnoVac 3.0.','Workshops,Web3,Blockchain'],
 ['Volunteer, NSBM Open Day 2026','IEEE Student Branch, NSBM','May 2026','I volunteered at the IEEE booth during NSBM Green University’s Open Day.','Volunteering,Teamwork'],
 ['Programme Team Member, IEEE DAY NSBM 2026','IEEE Student Branch, NSBM','2026','I designed an interactive game for IEEE DAY NSBM 2026 to give participants a fun way to get involved in the programme.','Game design,Event programming,Teamwork']
]
const googleBadge='https://www.skills.google/public_profiles/d7e4ccca-93da-442f-ad0e-1628375c11b5/badges/'
export const credentials=[
 ['Fundamentals of Agents','Hugging Face','Jun 2026'],
 ['Introduction to AI Agents','Google','Apr 2026',googleBadge+'23567179'],
 ['Gen AI: Beyond the Chatbot','Google','Apr 2026',googleBadge+'23567144'],
 ['AI/ML Engineer - Stage 1','SLIIT Faculty of Computing','Jan 2026','https://code.sliit.org/certificates/yiu9enb4m8','yiu9enb4m8'],
 ['Introduction to Large Language Models','Google','Jan 2024',googleBadge+'7185021'],
 ['Generative AI Fundamentals','Google','Jan 2024',googleBadge+'7290170'],
 ['Responsible AI: Applying AI Principles with Google Cloud','Google','Jan 2024',googleBadge+'7293052'],
 ['SkillShare DevForge: Modern Full Stack Development Workshop','IEEE Student Branch of NSBM Green University','Jun 2026'],
 ['Web Design for Beginners','University of Moratuwa','Jun 2023','','MsS0M34OHz']
]
export const skills=[
 ['Core languages','Python,TypeScript,JavaScript','Zara AI · Shopping assistant','Zara_Ai'],
 ['AI & agents','LLM APIs,Model Context Protocol (MCP),Tool calling,Google Gemini,Multilingual assistants,Human approval workflows','Zara AI · Tool integration','Zara_Ai'],
 ['Machine learning & vision','OpenCV,MediaPipe,scikit-learn,YOLOv8,Support vector machines (SVM),Virtual try-on','LUMA · Virtual fitting','textile-store'],
 ['Frontend','React,Next.js,Tailwind CSS,HTML5,CSS3','SuwaDora · Patient portal','mediflow'],
 ['Backend & APIs','FastAPI,Flask,Node.js,Express.js,REST APIs,SQLAlchemy','OpsFlow · Planning API','opsflow-ai'],
 ['Data & authentication','PostgreSQL,MySQL,MongoDB,SQL,Firebase Authentication,Cloud Firestore','Flow · Expense storage','Expense_tracker'],
 ['DevOps & testing','GitHub Actions,Docker,Jenkins,pytest,Microsoft Azure,Render,Git,GitHub','Docker and Jenkins pipeline','GitHub-Docker-and-Jenkins-CI-CD-Pipeline'],
 ['Additional technologies','C#,Java,Dart,Flutter,ASP.NET Core Web API,SignalR,Spring Boot','SuwaDora · Real-time queue','mediflow']
]
export const journey=[
 ['Jun 2023','Web design foundations','I took Web Design for Beginners at the University of Moratuwa.'],
 ['2025','Management Information Systems','I began my MIS degree at NSBM Green University.'],
 ['Feb 2026','Student research','I became Research Committee Lead for the IEEE Computer Society Chapter at NSBM.'],
 ['May 2026','Event Chair · TechnoVac 3.0','I chaired the IEEE NSBM workshop on Web3 and blockchain.'],
 ['Aug 2026','Programme Director · Duothan 6.0','I coordinated the programme for this national inter-university hackathon with the IEEE Student Branch at NSBM.'],
 ['Now','Seeking an SE or AI engineering internship','I’m looking for an internship where I can build software and develop AI agents.'],
 ['2028 · Expected','Graduation','BSc in Management Information Systems (Special)']
]
type Project={id:string,name:string,subtitle:string,date?:string,repo:string,live?:string,backend?:string,bullets:string[],tags:string,study?:{problem:string,decision:string,limit:string,steps:string[],example:string,metrics:[string,string][]}}
export const projects:Project[]=[
 {id:'zara-ai',name:'Zara AI',subtitle:'Multilingual shopping assistant',date:'May – Jul 2026',repo:'Zara_Ai',live:'https://zaraai-eta.vercel.app/',
 bullets:['I built a shopping assistant for the Kapruka Agent Challenge that understands English, Sinhala and Singlish.','I added a guided gift finder, side-by-side product comparisons and a review step before guest checkout. Zara uses Kapruka MCP tools to check delivery and track orders.'],
 tags:'Next.js,TypeScript,Python,Flask,DeepSeek,MCP',
 study:{problem:'A shopper wants a cake under Rs. 5,000 delivered to Kandy. A product search answers the price question. Delivery needs a separate check.',
 decision:'I connected a Next.js chat interface to a Flask service. Related tool calls share one MCP session, so Zara can look up products and check a delivery city without setting up a new session for each call.',
 limit:'The example below uses fictional prices and delivery results. It never places orders.',steps:['Read request','Search products','Check delivery','Reply'],example:'Zara calls shopping tools',
 metrics:[['3 Languages','English, සිංහල & Singlish shopping intent handling'],['1 Shared MCP Session','Shares a connection across related tool calls'],['Confirmation required','Mandatory user review gate before guest checkout']]}},
 {id:'opsflow-ai',name:'OpsFlow AI',subtitle:'Inventory forecasting & purchasing',repo:'opsflow-ai',live:'https://opsflow-ai-0yvz.onrender.com/',
 bullets:['I built a dashboard that flags low stock, tracks supplier deliveries and shows purchase costs in Sri Lankan rupees.','I used stock movements to estimate when products will run out and how much to reorder. Teams can review each request and update inventory on delivery.'],
 tags:'Python,FastAPI,PostgreSQL,JavaScript,Docker,Render,Gemini',
 study:{problem:'A warehouse has three laptops on hand and needs at least eight. Two more are already on order. How can the team request the remaining three without counting those incoming laptops twice?',
 decision:'I subtract outstanding requests from the shortage before suggesting a purchase. A different manager or owner reviews the request. When goods arrive, one database transaction records the receipt and updates stock. A version check prevents a second click from adding the same delivery twice. For products with enough history, I use exponential smoothing to give recent weekly demand more weight. Optional Gemini briefs use aggregate counts.',
 limit:'The public demo uses simulated records and resets on exit. Forecasts treat stock decreases as demand, so manual corrections can affect the estimates. Teams place orders with suppliers separately.',
 steps:['Check stock','Request units','Review purchase','Receive goods'],example:'OpsFlow tracks a replenishment request',
 metrics:[['1 Atomic Transaction','Records goods receipt & stock update together'],['Version-Locked Writes','Prevents duplicate delivery clicks from double-counting'],['Exponential Smoothing','Weights recent weekly demand & deducts open orders']]}},
 {id:'flow',name:'Flow',subtitle:'AI-assisted expense tracker',repo:'Expense_tracker',
 bullets:['I built a Flutter app for expenses, budgets, bills and savings goals.','Ripple uses Gemini to suggest changes. Users review and confirm them before the app saves to Firestore.'],
 tags:'Flutter,Dart,Firebase,Cloud Firestore,Gemini',
 study:{problem:'“How much did I spend on lunch?” and “Add lunch to my expenses” sound similar. Only one request should change the records.',
 decision:'Dart calculates the spending summary. Ripple explains the figures or prepares a proposed change. The record is only saved after the user reviews it and confirms the edit.',
 limit:'Flow records spending and budgets. It does not move money.',steps:['Ask Ripple','Propose edit','Confirm','Save record'],example:'Flow asks before saving',
 metrics:[['Deterministic Math','Dart computes all spending totals outside the LLM'],['Confirmation required','Ripple stages proposed edits for user confirmation'],['4 Finance Domains','Unified expenses, budgets, bills & savings goals']]}},
 {id:'suwadora',name:'SuwaDora',subtitle:'Outpatient portal · Live OPD queue',repo:'mediflow',live:'https://mediflow-frontend-gamma.vercel.app',
 bullets:['I built a patient portal for booking OPD tokens, checking in with a QR code and tracking a visit in real time.','Patients can review visit summaries, published lab results and follow-up appointments. The public board shows queue counts, token numbers and rooms.'],
 tags:'Next.js,TypeScript,C#,ASP.NET Core,SignalR,PostgreSQL,Firebase Authentication',
 study:{problem:'A patient has booked a token, but the waiting room board is empty. How can they tell whether they have checked in or missed their call?',
 decision:'I separated bookings from the checked-in queue. SignalR sends room calls to the display, and the board refreshes its counts every 15 seconds. A second lab staff member verifies each result before a doctor can publish it to the patient.',
 limit:'SuwaDora is an independent project inspired by the National Hospital of Sri Lanka in Colombo. It uses fictional records and does not book hospital appointments.',
 steps:['Book a token','Check in at reception','Watch for the room call','Review published results'],example:'From booking to follow-up',
 metrics:[['15s Queue Sync','SignalR room calls paired with 15-second board refresh'],['2-Step Lab Sign-off','Second staff verification required before doctor publish'],['Split Queue State','Separates scheduled bookings from checked-in patients']]}},
  {id:'supply',name:'LK Supply',subtitle:'Sri Lankan agricultural marketplace & order tracking',date:'Dec 2025 – Dec 2026',repo:'National-Food-Supply-Chain',backend:'lksupply-backend',live:'https://national-food-supply-chain.vercel.app/',
 bullets:['I built a marketplace with customer accounts, produce price trends and a map for tracking sample orders.','I used 720 sample orders across 25 Sri Lankan districts to show stock alerts, weekly deliveries and demand estimates.'],tags:'React,Java,Spring Boot,TiDB Cloud,JWT,Leaflet'},
 {id:'amana',name:'Amana',date:'Ongoing',subtitle:'Motor claims · Academic team prototype',repo:'Amana',
 bullets:['Our university team is building a system for looking up fictional motor insurance policies and registering claims.','Staff can filter a work queue by stage and inspect each claim’s incident details.'],tags:'React,TypeScript,Express.js,PostgreSQL'},
 {id:'luma',name:'LUMA',subtitle:'Sri Lankan fashion store · AI virtual try-on',repo:'textile-store',live:'https://lumastore.tech/',
 bullets:['I integrated the FASHN virtual try-on model so shoppers can preview 46 styles on their own photo and see how the fabric drapes, where the hem falls and how a print looks.','Shoppers can compare dress sizes using their measurements, preferred fit and the stretch of the fabric.'],
 tags:'Next.js,React,MongoDB,MediaPipe,FASHN,Microsoft Azure',
 study:{problem:'A shopper likes a dress but has two questions. How would it look on me? Which size should I choose? A generated image can help with the first question, but it cannot measure how a garment fits.',
 decision:'I deployed LUMA to Microsoft Azure App Service. FASHN combines the shopper’s photo with a product image to preview the outfit. I calculate size recommendations separately. The store compares bust, waist and hip measurements against each dress chart, adjusts for stretch and ranks sizes by the shopper’s preferred fit. It shows the closest match even when sold out, but only lets shoppers select an available size that meets the fit checks.',
 limit:'This is a demo store. Sample size charts and fit thresholds need validation with real garments. Virtual try-on is a visual estimate and depends on model availability. Checkout does not take real payments.',
 steps:['Choose a dress','Preview the style','Compare sizes','Check stock'],example:'LUMA compares dress sizes',
 metrics:[['46 Garment Styles','Virtual try-on previews hosted on Microsoft Azure'],['3 Fit Dimensions','Bust, waist & hip scored with fabric stretch adjustment'],['Stock-Gated Sizing','Surfaces closest fit while blocking sold-out selection']]}},
 {id:'autodoc-ai',name:'AutoDoc AI',subtitle:'Vehicle inspection · Team project',repo:'SahanRathnaweera/AutoDoc-AI-',
 bullets:['Our team trained a YOLOv8n model to locate damage such as dents and cracks in vehicle photos. Drivers can review each highlighted area before exporting a PDF report.','For engine sound detection, we built a separate classifier that analyzes a 10–15 second recording.'],
 tags:'Flutter,FastAPI,YOLOv8,ONNX,Python,scikit-learn',
 study:{problem:'A dent can be easy to spot in a photo and hard to locate in a written report. How could we let someone trace each finding back to the exact part of the car?',
 decision:'We numbered each detection and paired it with a box on the original photo, a damage label and a confidence score. For engine audio, we extracted sound features and trained a support vector machine (SVM). Keeping the two models independent lets drivers review photo results even when audio analysis is unavailable.',
 limit:'In our sample inspection, four photos produced five possible findings. The report marked engine audio and valuation as unavailable because those models were missing from that installation. The findings need human review.',
 steps:['Photograph the car','Record the engine (optional)','Review marked damage','Export a PDF'],example:'Vehicle inspection',
 metrics:[['2 Decoupled Models','YOLOv8n photo boxes + 10–15s engine audio SVM'],['Numbered Detections','Pairs each bounding box, label & score with PDF output'],['Graceful Fallback','Photo damage report still exports when audio is offline']]}},
]
export const requests=[
 ['English','en','Find a chocolate cake under Rs. 5,000 for delivery to Kandy.'],
 ['සිංහල','si','මහනුවරට බෙදාහරින්න පුළුවන් රුපියල් 5,000ට අඩු චොකලට් කේක් එකක් හොයලා දෙන්න.'],
 ['Singlish','si-Latn','Kandy walata deliver karanna puluwan Rs. 5,000 ta adu chocolate cake ekak hoyala denna.']
]
