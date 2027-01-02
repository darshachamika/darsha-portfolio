import {useState} from 'react'

const safeguards:Record<string,string>={
 'zara-ai':'The server checks request keys before checkout. A repeated key cannot reserve the same request twice within the guard window.',
 'opsflow-ai':'The planner blocks stale evidence and rechecks availability after approval to avoid reserving the same stock twice.',
 flow:'Ripple stages proposed edits for review. The user can reject a change before it reaches the ledger.',
 suwadora:'Reception check-in determines who joins the waiting queue. A periodic refresh supplements live updates on the display.',
 luma:'If inventory cannot be read, the catalogue stays visible but every size is marked unavailable.',
 'autodoc-ai':'When the audio model is missing, the report marks audio unavailable and still shows photo findings.'
}

const records: Record<string, {role:string, flow:string[][], label:string, note:string, commit:string, source:string}> = {
  "zara-ai": {
    "role": "I connected the Flask backend to MCP tools for multilingual shopping requests.",
    "flow": [
      [
        "Next.js chat",
        "Flask API"
      ],
      [
        "Flask API",
        "DeepSeek tool selection"
      ],
      [
        "Flask API",
        "Kapruka MCP",
        "Search and delivery"
      ]
    ],
    "label": "Checkout guard test passed",
    "note": "Ten concurrent attempts with the same request key produced one reservation. This local test did not place an order.",
    "commit": "https://github.com/darshachamika/Zara_Ai/commit/b77882570527686d491ceda7b47eb467817cfc5c",
    "source": "https://github.com/darshachamika/Zara_Ai/blob/9f1102c3786b227f76317dd7b3542aeadcf4908b/backend/test_guards.py"
  },
  "opsflow-ai": {
    "role": "I added stock coverage controls and a simulated purchasing demo.",
    "flow": [
      [
        "Stock and arrivals",
        "Deadline check",
        "Transfer or purchase",
        "Manager approval",
        "Recheck and reserve",
        "Mock ERP"
      ]
    ],
    "label": "17 shortage tests passed",
    "note": "The planning calculation handled shortages, surplus stock and invalid quantities. Forecast error still needs historical demand data.",
    "commit": "https://github.com/darshachamika/opsflow-ai/commit/229cb98ebabe0653721577040a17efa386e74b1e",
    "source": "https://github.com/darshachamika/opsflow-ai/blob/5b628343df5587397e2b91502f5bf21e39cb8dfa/backend/tests/unit/test_impact.py"
  },
  "flow": {
    "role": "I implemented the Dart service for creating, reading, updating and deleting expenses.",
    "flow": [
      [
        "Flutter screens",
        "Ripple controller",
        "Gemini proposal",
        "User review",
        "Dart services",
        "Firestore"
      ]
    ],
    "label": "Widget test suite",
    "note": "The linked tests exercise interface behaviour. Transaction accuracy needs separate checks against a reference ledger.",
    "commit": "https://github.com/darshachamika/Expense_tracker/commit/dbf16d176bc6a7b6bb87f830a00c315f4b5f613f",
    "source": "https://github.com/darshachamika/Expense_tracker/blob/07f802286544f0d41a8d71b14cd680d11145cb91/test/flow_ui_test.dart"
  },
  "suwadora": {
    "role": "I added patient booking history to the OPD API.",
    "flow": [
      [
        "Next.js portal",
        "Firebase sign-in",
        "ASP.NET Core API"
      ],
      [
        "API",
        "PostgreSQL"
      ],
      [
        "API",
        "SignalR",
        "Queue display"
      ]
    ],
    "label": "Browser workflow tests",
    "note": "The browser suite exercises the OPD workflow with test records. A separate load test would be needed to measure queue delays.",
    "commit": "https://github.com/darshachamika/mediflow/commit/58d1ca4e3a184f4a0e51c760e55c4376a61f3227",
    "source": "https://github.com/darshachamika/mediflow/blob/e25610b2f270f8f8860e48f26ec40579f0129b40/frontend/tests/opd-workflow.mjs"
  },
  "supply": {
    "role": "I changed how the stock service handles the status supplied by the frontend.",
    "flow": [
      [
        "Marketplace",
        "Axios client",
        "LK Supply API"
      ]
    ],
    "label": "Manual checks",
    "note": "The frontend README lists manual verification steps.",
    "commit": "https://github.com/darshachamika/National-Food-Supply-Chain/commit/7041be0c3705557ce0ce71aa87f264f48bd3f8af",
    "source": ""
  },
  "amana": {
    "role": "I worked on the staff portal and replaced simulated workflows with database-backed transactions.",
    "flow": [
      [
        "Incident intake",
        "Document review",
        "Estimate referral",
        "Supervisor decision"
      ]
    ],
    "label": "Academic team prototype",
    "note": "The service stores claim history in PostgreSQL and uses synthetic records.",
    "commit": "https://github.com/darshachamika/Amana/commit/7e1d8e30ba382b1372829f733cdf2259b9a4e72d",
    "source": ""
  },
  "luma": {
    "role": "I added a fallback that keeps the catalogue visible and blocks checkout during database outages.",
    "flow": [
      [
        "Product page",
        "FASHN or local preview"
      ],
      [
        "Size profile and garment chart",
        "Size estimate"
      ],
      [
        "Inventory lookup",
        "Available sizes",
        "Checkout"
      ]
    ],
    "label": "5 inventory scenarios passed",
    "note": "Using a simulated database, I checked available stock, sold-out sizes, missing sizes, missing products and a database outage. This measures inventory behaviour only.",
    "commit": "https://github.com/darshachamika/textile-store/commit/394a1003df2deca6ea76c8a6a9b7dc19d0e6033c",
    "source": "https://github.com/darshachamika/textile-store/blob/5e2f8462fee0df2a752e29bf6a760043510e781c/lib/availability.mjs"
  },
  "autodoc-ai": {
    "role": "I added ONNX-based car damage analysis and a separate Gemini path for motorcycle photos.",
    "flow": [
      [
        "Flutter photos",
        "FastAPI",
        "Damage model",
        "Review and PDF"
      ],
      [
        "Optional audio",
        "Audio classifier",
        "Inspection report"
      ]
    ],
    "label": "One sample inspection",
    "note": "Four photos yielded five candidate findings. Audio and valuation were unavailable. The linked parser tests cover vehicle details, not detection accuracy.",
    "commit": "https://github.com/SahanRathnaweera/AutoDoc-AI-/commit/a4ce51e3388db51685bde40629f859ec71422904",
    "source": "https://github.com/SahanRathnaweera/AutoDoc-AI-/blob/043b0e3c7eaa4026144bc1e172eac136e357e1a2/test/vehicle_parser_test.dart"
  }
}

export function Contribution({id}:{id:string}){
 const item=records[id]
 return <details className="inside contribution"><summary>My contribution</summary>
  <p>{item.role} <a href={item.commit}>View commit ↗</a></p>
 </details>
}

export function Engineering({id}:{id:string}){
 const item=records[id]
 const [selected,select]=useState(0)
 const [open,toggle]=useState(false)
 return <section className="engineering" aria-label="Architecture and evidence">
  <h2>System architecture</h2>
  {item.flow.length>1 && <div className="routes" role="group" aria-label="Explore a data path">
   {item.flow.map((path,i)=><button type="button" key={i} aria-pressed={i===selected} onClick={()=>select(i)}>{path[path.length-1]}</button>)}
  </div>}
  <ol className="pipeline" aria-live="polite">{item.flow[selected].map((step,i)=><li key={step}><small>0{i+1}</small>{step}</li>)}</ol>
  <button className="trace" type="button" aria-expanded={open} onClick={()=>toggle(!open)}>{open?'Hide':'Show'} failure handling</button>
  {open&&<p>{safeguards[id]}</p>}
  <div className="proof">
   <div><h3>My contribution</h3><p>{item.role}</p><a href={item.commit}>Review commit ↗</a></div>
   <div><h3>{item.label}</h3><p>{item.note}</p>
    <a href={item.source}>{id==='luma'?'Inventory logic':'Test source'} ↗</a>
    {id==='luma'&&<a href="https://github.com/darshachamika/darsha-portfolio/blob/main/scripts/check-inventory.mjs"> Reproduce checks ↗</a>}
   </div>
  </div>
 </section>
}
