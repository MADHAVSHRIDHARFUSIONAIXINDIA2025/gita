/* Auto-generated from Gita.html — run: npm run extract:gita-js */
// Shim: Next.js loads this script afterInteractive (after DOMContentLoaded).
// The original site registered a single DOMContentLoaded listener for the mega menu.
(function () {
  var d = document;
  var orig = d.addEventListener.bind(d);
  d.addEventListener = function (type, listener, options) {
    if (type === "DOMContentLoaded" && d.readyState !== "loading") {
      if (typeof listener === "function") {
        queueMicrotask(function () {
          listener.call(d, new Event("DOMContentLoaded"));
        });
      } else if (listener && typeof listener.handleEvent === "function") {
        queueMicrotask(function () {
          listener.handleEvent(new Event("DOMContentLoaded"));
        });
      }
      return;
    }
    return orig(type, listener, options);
  };
})();

const uniData = {
  mit: {
    name: "MIT — Massachusetts Institute of Technology",
    country: "🇺🇸 United States",
    focus: "Systems Thinking & Cognitive Science",
    intro: "MIT is one of the world's foremost research universities. Through MIT OpenCourseWare (OCW), it freely publishes thousands of course materials. The following resources are specifically relevant to thinking, cognition, and reasoning — curated by GITA for their alignment with the GCS framework.",
    sections: [
      {
        title: "Cognitive & Thinking Materials — MIT OpenCourseWare",
        refs: [
          { title:"MIT OCW — Lecture: Thinking (PDF)", desc:"Lecture notes PDF on the thinking process from MIT's Introduction to Psychology course. Covers reasoning, problem-solving and cognitive biases. Free downloadable.", tag:"Critical Thinking · Meta-Cognition", url:"https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/mit9_00scf11_lec13_think/" },
          { title:"MIT OCW — Lecture 13 Thinking: Full Transcript", desc:"Complete lecture transcript on thinking — suitable for deep reading and annotation. Covers heuristics, cognitive shortcuts and reasoning strategies.", tag:"Critical Thinking · Decision Quality", url:"https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-13-thinking/" },
          { title:"MIT OCW — Introduction to Psychology: Complete Lecture Notes", desc:"Full lecture note set for MIT's psychology course — includes thinking, cognition, memory, attention and perception. Foundation material for GCS understanding.", tag:"Systemic Thinking · Cognitive Agility", url:"https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-notes/" },
          { title:"Open Mind Journal — MIT & Harvard Funded Open-Access Journal", desc:"A fully open-access cognitive science journal co-sponsored by MIT. Publishes peer-reviewed research on perception, decision-making, reasoning and language.", tag:"Decision Quality · Meta-Cognition", url:"https://direct.mit.edu/opmi" }
        ]
      },
      {
        title: "Systems Thinking & First Principles — MIT Resources",
        refs: [
          { title:"MIT Sloan — System Dynamics Group Resources", desc:"MIT Sloan's System Dynamics group offers foundational materials on systems thinking — how complex systems behave over time. Directly relevant to GITA's Systemic Thinking dimension.", tag:"Systemic Thinking", url:"https://mitsloan.mit.edu/faculty/academic-groups/system-dynamics/about-us" },
          { title:"MIT OpenCourseWare — Cognitive Neuroscience", desc:"Course materials exploring the neural basis of cognition, thought and decision-making. Bridges neuroscience and thinking quality.", tag:"Cognitive Agility · Critical Thinking", url:"https://ocw.mit.edu/courses/9-20-animal-behavior-fall-2013/" }
        ]
      }
    ]
  },
  stanford: {
    name: "Stanford University",
    country: "🇺🇸 United States",
    focus: "Design Thinking & Critical Reasoning",
    intro: "Stanford University is a global leader in design thinking, critical reasoning and philosophy of mind. Its open resources — from the Stanford Encyclopedia of Philosophy to d.school publications — form a rich foundation for understanding and developing thinking quality.",
    sections: [
      {
        title: "Critical Thinking & Philosophical Reasoning",
        refs: [
          { title:"Stanford Encyclopedia of Philosophy (SEP) — Critical Thinking", desc:"The authoritative, peer-reviewed free entry defining critical thinking from first principles. Written by leading philosophers — the gold standard reference for anyone studying thinking quality.", tag:"Critical Thinking · Ethical Reasoning", url:"https://plato.stanford.edu/entries/critical-thinking/" },
          { title:"Stanford Encyclopedia of Philosophy — Embodied Cognition", desc:"Deep exploration of how cognition is shaped by the body and environment — a key dimension of creative and systemic thinking.", tag:"Creative Thinking · Systemic Thinking", url:"https://plato.stanford.edu/entries/embodied-cognition/" },
          { title:"Stanford Encyclopedia of Philosophy — Full Portal", desc:"The world's best free philosophy and cognitive science reference. Thousands of peer-reviewed entries on reasoning, logic, ethics, epistemology and mind.", tag:"All GCS Dimensions", url:"https://plato.stanford.edu/" },
          { title:"Precision Questioning — Stanford Framework Overview", desc:"Stanford-developed framework for structured, precise questioning — the foundation of rigorous logical and analytical reasoning.", tag:"Critical Thinking · Decision Quality", url:"https://en.wikipedia.org/wiki/Precision_questioning" }
        ]
      },
      {
        title: "Design Thinking & Innovation Cognition",
        refs: [
          { title:"Stanford d.school — Design Thinking Resources", desc:"Stanford's Hasso Plattner Institute of Design (d.school) publishes free frameworks on human-centered design thinking. The 5-stage model is a cornerstone of creative and systemic thinking.", tag:"Creative Thinking · Systemic Thinking", url:"https://dschool.stanford.edu/resources" },
          { title:"Frontiers in Education — Critical Thinking & Online Reasoning", desc:"Open-access research article on critical thinking skills and reasoning development — published in Frontiers journal, referenced widely in Stanford pedagogy circles.", tag:"Critical Thinking", url:"https://www.frontiersin.org/articles/10.3389/feduc.2020.577843/full" }
        ]
      }
    ]
  },
  harvard: {
    name: "Harvard University",
    country: "🇺🇸 United States",
    focus: "Decision Science & Cognitive Psychology",
    intro: "Harvard University's research on cognition, decision-making and learning is among the most cited in the world. Through Project Zero, the Department of Psychology, and open-access publications, Harvard provides exceptional free resources on thinking quality.",
    sections: [
      {
        title: "Cognition, Thinking & Understanding — Harvard Project Zero",
        refs: [
          { title:"Harvard Project Zero — Cognition & Thinking Resources", desc:"Harvard's education research initiative focused on learning, thinking and understanding. Offers free frameworks, tools and research findings on how people think and learn effectively.", tag:"Meta-Cognition · Critical Thinking", url:"https://pz.harvard.edu/topics/cognition-thinking-understanding" },
          { title:"Harvard Project Zero — Thinking Routines Toolbox", desc:"A practical, freely accessible collection of thinking routines developed at Harvard — structured approaches to making thinking visible and improving reasoning quality.", tag:"Critical Thinking · Cognitive Agility", url:"https://pz.harvard.edu/thinking-routines" }
        ]
      },
      {
        title: "Psychology & Decision Science",
        refs: [
          { title:"Harvard Psychology — Cognition, Brain & Behavior Research", desc:"Overview of Harvard's cognitive psychology research programme — covers cognition, memory, attention, reasoning and perception. Foundation for understanding GCS dimensions scientifically.", tag:"Decision Quality · Cognitive Agility", url:"https://psychology.fas.harvard.edu/cognition-brain-behavior" },
          { title:"Open Mind Journal — MIT & Harvard Co-Sponsored", desc:"Open-access cognitive science journal with free peer-reviewed research on decision-making, perception, reasoning and language — co-funded by Harvard and MIT.", tag:"Decision Quality · Meta-Cognition", url:"https://direct.mit.edu/opmi" },
          { title:"PsyArXiv — Psychology Preprint Repository", desc:"Free access to psychology research manuscripts before formal publication — includes Harvard-affiliated research on cognition, reasoning and behavioural decision-making.", tag:"Decision Quality · Critical Thinking", url:"https://psyarxiv.com/" }
        ]
      }
    ]
  },
  oxford: {
    name: "University of Oxford",
    country: "🇬🇧 United Kingdom",
    focus: "Strategic Thinking & Philosophy of Mind",
    intro: "Oxford is one of the world's oldest and most prestigious universities, with exceptional depth in philosophy of mind, ethics, epistemology and strategic reasoning. Its open-access resources provide foundational and advanced material on thinking quality.",
    sections: [
      {
        title: "Philosophy of Mind & Epistemology",
        refs: [
          { title:"Oxford Academic — Open-Access Cognitive Science Articles", desc:"Oxford University Press publishes a range of open-access articles on cognition, reasoning and decision-making. Searchable by topic — filter for 'thinking', 'cognition', 'reasoning'.", tag:"Critical Thinking · Meta-Cognition", url:"https://academic.oup.com/journals/pages/open_access" },
          { title:"Oxford Bibliographies — Philosophy of Mind", desc:"Expert-curated, peer-reviewed bibliographic guide to philosophy of mind — covering consciousness, cognition, reasoning and mental representation.", tag:"Meta-Cognition · Systemic Thinking", url:"https://www.oxfordbibliographies.com/browse?module_0=obo-9780195396577" },
          { title:"Ethics & Moral Reasoning — Oxford Resources", desc:"Oxford's Philosophy department offers foundational resources on ethical reasoning — a core dimension of GITA's GCS framework (Ethical Reasoning dimension).", tag:"Ethical Reasoning", url:"https://www.philosophy.ox.ac.uk/research" }
        ]
      },
      {
        title: "Strategic & Decision Thinking — Oxford Saïd",
        refs: [
          { title:"Oxford Saïd Business School — Strategy & Decision Making", desc:"Saïd Business School's research on strategic thinking, cognitive frames and decision quality in organisational contexts.", tag:"Decision Quality · Systemic Thinking", url:"https://www.sbs.ox.ac.uk/research/subjects/strategy" },
          { title:"CogPrints — Cognitive Science Open Archive", desc:"Free archive of over 4,000 cognitive science papers — including Oxford-affiliated research on thinking, language, memory and reasoning.", tag:"All GCS Dimensions", url:"https://cogprints.org/" }
        ]
      }
    ]
  },
  sorbonne: {
    name: "University of Cambridge",
    country: "🇬🇧 United Kingdom",
    focus: "Cognitive Neuroscience & Critical Thinking",
    intro: "The University of Cambridge — founded in 1209 — is one of the world's oldest and most prestigious universities. Its MRC Cognition and Brain Sciences Unit is a globally leading centre for cognitive neuroscience. Cambridge's research on thinking, decision-making and metacognition is among the most cited in the world, and its curriculum is followed by thousands of schools globally including many in India.",
    sections: [
      {
        title: "Cognitive Neuroscience & Thinking Research — Cambridge",
        refs: [
          { title:"Cambridge Psychology — Cognitive Neuroscience Research Programme", desc:"Cambridge's Psychology Department researches speech, language, memory, decision-making, executive function and fronto-executive control — the full spectrum of cognitive processes underlying thinking quality. Directly maps to all 7 GCS dimensions.", tag:"Critical Thinking · Decision Quality · Cognitive Agility", url:"https://www.psychol.cam.ac.uk/people/research-themes/cognitive-neuroscience" },
          { title:"Cambridge MRC Cognition & Brain Sciences Unit", desc:"One of the world's foremost centres for cognitive neuroscience research. Studies how the brain supports thinking, attention, memory, language and decision-making. Research is widely published in open-access formats.", tag:"Meta-Cognition · Cognitive Agility", url:"https://www.mrc-cbu.cam.ac.uk/" },
          { title:"Cambridge MPhil in Cognitive Neurosciences — Programme Overview", desc:"Cambridge's research-intensive Cognitive Neuroscience programme covers advanced thinking, neuroimaging, critical thinking methodology and independent scientific research — a window into how Cambridge trains the world's top cognitive scientists.", tag:"Critical Thinking · Systemic Thinking", url:"https://www.postgraduate.study.cam.ac.uk/courses/directory/cvcmmpcns" }
        ]
      },
      {
        title: "Open-Access Research — Decision Making, Metacognition & Reasoning",
        refs: [
          { title:"Cambridge Core — Open Access Journals Portal", desc:"Cambridge University Press's open-access portal — hosts fully peer-reviewed free journals on cognitive science, psychology, neuroscience and reasoning. Cambridge has committed to full open access across its journals.", tag:"All GCS Dimensions", url:"https://www.cambridge.org/core/open-research/open-access/open-access-journal-flips" },
          { title:"Cambridge Apollo Repository — Open Research Archive", desc:"Cambridge's institutional open-access repository — freely accessible research papers from Cambridge faculty across cognitive science, psychology, decision-making and behavioural research.", tag:"Decision Quality · Meta-Cognition", url:"https://www.repository.cam.ac.uk/" },
          { title:"Metacognition Research — SpringerLink Open Access", desc:"Peer-reviewed open-access articles on metacognition — thinking about thinking — the highest-order GCS dimension. Includes Cambridge-affiliated cognitive science research.", tag:"Meta-Cognition · Critical Thinking", url:"https://link.springer.com/subjects/metacognition" }
        ]
      }
    ]
  },
  tokyo: {
    name: "University of Tokyo — 東京大学",
    country: "🇯🇵 Japan",
    focus: "Cognitive & Behavioural Sciences · Neurointelligence",
    intro: "The University of Tokyo (UTokyo) is Asia's highest-ranked research institution. Its Cognitive and Behavioral Sciences department and the International Research Center for Neurointelligence (IRCN) — a World Premier Institute — produce globally cited research on how human thinking, cognition and intelligence work at a neural and behavioural level. The resources below are specifically focused on thinking, cognition and decision-making.",
    sections: [
      {
        title: "UTokyo — Cognitive & Behavioural Sciences",
        refs: [
          { title:"UTokyo — Cognitive & Behavioural Sciences Department (Official)", desc:"The University of Tokyo's official Cognitive and Behavioural Sciences programme — covers thinking, reasoning, judgment, decision-making, memory, attention and perception. Foundational reading on how Tokyo approaches the science of thinking.", tag:"Critical Thinking · Cognitive Agility", url:"https://www.c.u-tokyo.ac.jp/eng_site/info/academics/fas/digs/cbs/" },
          { title:"UTokyo IRCN — How Does Human Intelligence Arise? (Research Overview)", desc:"The International Research Center for Neurointelligence at UTokyo investigates the core principles of how human thinking and intelligence develop at a neural level — directly relevant to understanding cognitive quality and the science behind GCS dimensions.", tag:"Meta-Cognition · Systemic Thinking", url:"https://ircn.jp/en/research" },
          { title:"UTokyo IRCN — Principal Investigators: Cognitive Developmental Research", desc:"UTokyo's IRCN research team explores predictive processing, social cognition, creativity and intelligence development. Includes Prof. Yukie Nagai's work on cognitive developmental robotics and social thinking.", tag:"Creative Thinking · Cognitive Agility", url:"https://ircn.jp/en/mission/people" }
        ]
      },
      {
        title: "Open-Access Research — Thinking, Metacognition & Decision-Making",
        refs: [
          { title:"PMC Open Access — Metacognition in Human Decision-Making (Royal Society)", desc:"Fully open-access peer-reviewed paper on how metacognition — thinking about thinking — drives confidence and error monitoring in decisions. One of the most cited papers on metacognitive decision quality. Free to read.", tag:"Meta-Cognition · Decision Quality", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3318764/" },
          { title:"Frontiers in Psychology — Metacognitive Strategies & Critical Thinking (Open Access)", desc:"Open-access research on how metacognitive strategies directly improve critical thinking ability — with practical educational interventions. Fully free to read and download.", tag:"Critical Thinking · Meta-Cognition", url:"https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.913219/full" },
          { title:"J-STAGE — Japan's National Open Science Platform", desc:"Japan's government-funded open-access platform for scientific research. Search 'critical thinking', 'metacognition', or 'cognitive decision making' to access Japan's best cognitive science research — including UTokyo-affiliated papers.", tag:"All GCS Dimensions", url:"https://www.jstage.jst.go.jp/browse/-char/en" }
        ]
      }
    ]
  }
};

function openUniPage(id) {
  const uni = uniData[id];
  if (!uni) return;

  document.getElementById('uniHeader').innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:1.5rem;flex-wrap:wrap;">
      <div style="background:rgba(212,175,55,0.08);border:1px solid var(--border);padding:1.2rem 2rem;text-align:center;min-width:120px;">
        <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--gold);">${id === 'mit' ? 'MIT' : id === 'stanford' ? 'Stanford' : id === 'harvard' ? 'Harvard' : id === 'oxford' ? 'Oxford' : id === 'sorbonne' ? 'Cambridge' : 'UTokyo'}</div>
      </div>
      <div style="flex:1;min-width:200px;">
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;font-weight:400;margin-bottom:0.3rem;">${uni.name}</h2>
        <div style="font-size:0.78rem;color:var(--gold);margin-bottom:0.3rem;">${uni.country}</div>
        <div style="font-size:0.78rem;color:#D4DFF0;margin-bottom:1rem;">Focus Area: ${uni.focus}</div>
        <p style="font-size:0.88rem;color:#D4DFF0;line-height:1.75;">${uni.intro}</p>
      </div>
    </div>`;

  let html = '';
  uni.sections.forEach(sec => {
    html += `<div style="margin-bottom:3rem;">
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:var(--white);margin-bottom:1.5rem;padding-bottom:0.7rem;border-bottom:1px solid var(--border);">🔹 ${sec.title}</h3>
      <div style="display:flex;flex-direction:column;gap:1rem;">`;
    sec.refs.forEach(ref => {
      html += `
        <div style="background:rgba(255,255,255,0.02);border:1px solid var(--border);padding:1.4rem 1.5rem;transition:border-color 0.3s;" onmouseover="this.style.borderColor='var(--gold)'" onmouseout="this.style.borderColor='var(--border)'">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:1rem;flex-wrap:wrap;margin-bottom:0.6rem;">
            <span onclick="window.open('${ref.url}','_blank','noopener,noreferrer')" style="color:var(--white);text-decoration:none;font-size:0.95rem;font-weight:600;line-height:1.4;flex:1;cursor:pointer;" onmouseover="this.style.color='var(--gold)';this.style.textDecoration='underline'" onmouseout="this.style.color='var(--white)';this.style.textDecoration='none'">${ref.title} ↗</span>
          </div>
          <p style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;margin-bottom:0.8rem;">${ref.desc}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.8rem;">
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              ${ref.tag.split('·').map(t=>`<span style="font-size:0.65rem;border:1px solid rgba(212,175,55,0.3);color:var(--gold);padding:0.2rem 0.6rem;letter-spacing:0.08em;">${t.trim()}</span>`).join('')}
            </div>
            <button onclick="window.open('${ref.url}','_blank','noopener,noreferrer')" style="background:var(--gold);color:var(--navy);border:none;padding:0.45rem 1rem;font-size:0.72rem;font-weight:700;letter-spacing:0.08em;cursor:pointer;white-space:nowrap;transition:background 0.3s;" onmouseover="this.style.background='var(--gold-light)'" onmouseout="this.style.background='var(--gold)'">Open Article ↗</button>
          </div>
        </div>`;
    });
    html += `</div></div>`;
  });

  document.getElementById('uniContent').innerHTML = html;
  document.getElementById('uniOverlay').style.display = 'block';
  document.getElementById('uniOverlay').scrollTop = 0;
}

function closeUniPage() {
  document.getElementById('uniOverlay').style.display = 'none';
}

/* --- chunk --- */

// ===== AUDIT STATE =====

// ===== AUDIT V2 STATE =====
let auditLang = 'en';
let auditStep = 'welcome';
let auditCurrent = 0;
let auditAnswers = {};
let auditProfile = {};

// ===== TRANSLATIONS =====
const AT = {
  en: {
    welcomeTitle: "Discover Your Hidden Potential",
    welcomeSub: "This Free Thinking Audit reveals the gap between your reality and your self-perception — that gap is your hidden potential.",
    welcomeBtn: "Begin Audit →",
    welcomeNote: "7 minutes · 20 questions · Free",
    formTitle: "Tell Us About You",
    formSub: "This is your reality baseline — answer honestly for accurate results.",
    name:"Full Name", namePh:"Your name",
    email:"Email Address", emailPh:"your@email.com",
    phone:"Mobile Number", phonePh:"+91 XXXXX XXXXX",
    gender:"Gender", genderOpts:["Male","Female","Other"],
    age:"Age Group", ageOpts:["18–25","26–35","36–50","50+"],
    profession:"Profession", profOpts:["Student","Government Job","Private Job","Business / Entrepreneur","Freelancer","Consultant","Other"],
    income:"Monthly Income", incomeOpts:["Below ₹20,000","₹20k–₹50k","₹50k–₹1L","Above ₹1L"],
    incexp:"Income : Expense Ratio", incexpOpts:["Earn 100, Spend 100","Earn 100, Spend 90","Earn 100, Spend 50","Earn 100, Spend 20"],
    freetime:"Daily Free Time", freetimeOpts:["Less than 1 hour","1–3 hours","3–5 hours","More than 5 hours"],
    startBtn:"Start the Audit →",
    prevBtn:"← Back",
    submitBtn:"Reveal My Results →",
    resultTitle:"Your Thinking Audit Report",
    resultUsed:"Potential Used", resultHidden:"Hidden Potential", resultGCS:"GCS Score",
    resultTagline:"is locked inside you — waiting to be unleashed.",
    resultCTA1:"Register for Thinking Audit + Academy",
    resultCTA2:"Learn More About TPO",
    interestedLabel:"I am interested in:",
    interestedOpts:["Detailed Paid Audit","Thinking Academy (TPO)","Both"],
    endMsg2:"can be unlocked through GITA's Detailed Paid Audit and Thinking Process Optimization program.",
    gapLabel:"Reality vs Self-Perception Gap",
    gapDesc:"The bigger this gap, the more untapped potential you carry.",
    realityLabel:"Your Reality Score",
    perceptionLabel:"Your Self-Perception Score",
    cats:{ GM:"Growth Mindset", LI:"Learning Investment", DQ:"Decision Quality", RA:"Risk Appetite", SA:"Self-Awareness" },
    catDesc:{ GM:"Drive to grow beyond comfort zone", LI:"How actively you invest in learning", DQ:"Quality of decisions and thinking systems", RA:"Willingness to take calculated risks", SA:"Ability to question your own thinking" },
    gapInsight: {
      high: "Your self-belief is high but your actions tell a different story. This is the classic hidden potential trap — you think bigger than you act.",
      medium: "There is a moderate gap between what you believe about yourself and what your life reflects. Focused thinking intervention can bridge this fast.",
      low: "Your self-perception aligns closely with your reality. You are either highly self-aware — or you are underestimating yourself on both counts."
    }
  },
  hi: {
    welcomeTitle:"अपनी छिपी हुई क्षमता जानें",
    welcomeSub:"यह Audit आपकी reality और self-perception के बीच का gap मापता है — वही gap आपकी छिपी हुई क्षमता है।",
    welcomeBtn:"Audit शुरू करें →",
    welcomeNote:"7 मिनट · 20 सवाल · बिल्कुल मुफ़्त",
    formTitle:"अपनी असली स्थिति बताएं",
    formSub:"यह आपकी reality baseline है — सटीक results के लिए ईमानदारी से भरें।",
    name:"पूरा नाम", namePh:"आपका नाम",
    email:"Email पता", emailPh:"your@email.com",
    phone:"मोबाइल नंबर", phonePh:"+91 XXXXX XXXXX",
    gender:"लिंग", genderOpts:["पुरुष","महिला","अन्य"],
    age:"आयु वर्ग", ageOpts:["18–25","26–35","36–50","50+"],
    profession:"पेशा", profOpts:["छात्र","सरकारी नौकरी","प्राइवेट नौकरी","व्यवसाय / उद्यमी","Freelancer","Consultant","अन्य"],
    income:"मासिक आय", incomeOpts:["₹20,000 से कम","₹20k–₹50k","₹50k–₹1L","₹1L से अधिक"],
    incexp:"आय : व्यय अनुपात", incexpOpts:["कमाई 100, खर्च 100","कमाई 100, खर्च 90","कमाई 100, खर्च 50","कमाई 100, खर्च 20"],
    freetime:"दैनिक खाली समय", freetimeOpts:["1 घंटे से कम","1–3 घंटे","3–5 घंटे","5 घंटे से अधिक"],
    startBtn:"Audit शुरू करें →",
    prevBtn:"← वापस",
    submitBtn:"मेरे Results देखें →",
    resultTitle:"आपकी Thinking Audit Report",
    resultUsed:"उपयोग क्षमता", resultHidden:"छिपी क्षमता", resultGCS:"GCS स्कोर",
    resultTagline:"आपके भीतर बंद है — अनलॉक होने की प्रतीक्षा में।",
    resultCTA1:"Thinking Audit + Academy के लिए Register करें",
    resultCTA2:"TPO के बारे में जानें",
    interestedLabel:"मुझे interest है:",
    interestedOpts:["Detailed Paid Audit","Thinking Academy (TPO)","दोनों"],
    endMsg2:"को GITA के Detailed Paid Audit और TPO program से unlock किया जा सकता है।",
    gapLabel:"Reality vs Self-Perception Gap",
    gapDesc:"यह gap जितना बड़ा, उतनी ज़्यादा छिपी हुई क्षमता।",
    realityLabel:"आपका Reality Score",
    perceptionLabel:"आपका Self-Perception Score",
    cats:{ GM:"Growth Mindset", LI:"Learning Investment", DQ:"Decision Quality", RA:"Risk Appetite", SA:"Self-Awareness" },
    catDesc:{ GM:"Comfort zone से आगे बढ़ने की इच्छाशक्ति", LI:"Learning में कितना निवेश करते हैं", DQ:"Decisions और thinking की quality", RA:"Calculated risk लेने की तत्परता", SA:"अपनी सोच को खुद audit करने की क्षमता" },
    gapInsight:{
      high:"आपका self-belief ऊँचा है लेकिन actions कुछ और बता रहे हैं। यही hidden potential का सबसे बड़ा trap है — आप सोचते बड़ा हैं, करते कम हैं।",
      medium:"आपकी self-perception और reality के बीच moderate gap है। Focused thinking intervention इसे जल्दी bridge कर सकता है।",
      low:"आपकी self-perception reality से काफी मेल खाती है। आप या तो highly self-aware हैं — या दोनों तरफ से खुद को कम आँक रहे हैं।"
    }
  }
};

// ===== QUESTIONS =====
const AQ = [
  { cat:'GM', en:"How satisfied are you with your current life situation?", hi:"आप अपनी वर्तमान जीवन स्थिति से कितने संतुष्ट हैं?", opts:{en:["Very satisfied — no change needed","Somewhat satisfied","Needs significant improvement","Major overhaul needed"],hi:["बहुत संतुष्ट — कोई बदलाव नहीं चाहिए","कुछ हद तक संतुष्ट","काफी सुधार की जरूरत है","बड़े बदलाव की जरूरत है"]}, scores:[1,2,3,4] },
  { cat:'GM', en:"If your income could become 3× in 5 years — what would you do right now?", hi:"यदि आपकी आय 5 साल में 3 गुना हो सकती हो — तो आप अभी क्या करेंगे?", opts:{en:["Nothing different — continue as is","Try a little harder","Immediately learn new skills and strategies","Completely redesign my life strategy today"],hi:["कुछ अलग नहीं — जैसा चल रहा है","थोड़ा ज्यादा प्रयास","तुरंत नई स्किल सीखना शुरू करूंगा","आज ही पूरी रणनीति बदल दूंगा"]}, scores:[1,2,3,4] },
  { cat:'GM', en:"How much has your actual income grown in the last 5 years?", hi:"पिछले 5 वर्षों में आपकी वास्तविक आय कितनी बढ़ी है?", opts:{en:["Same or less","Grown slightly (10–20%)","Nearly doubled","More than doubled"],hi:["समान या कम","थोड़ी बढ़ी (10–20%)","लगभग दोगुनी","दोगुने से ज्यादा"]}, scores:[1,2,3,4] },
  { cat:'LI', en:"How do you actually spend most of your free time?", hi:"आप अपना अधिकांश खाली समय वास्तव में कैसे बिताते हैं?", opts:{en:["Entertainment — TV, movies, web series","Social media scrolling","Occasionally learning something useful","Consistently building skills or projects"],hi:["मनोरंजन — TV, movies","सोशल मीडिया scrolling","कभी-कभी कुछ उपयोगी सीखते हैं","नियमित रूप से स्किल या प्रोजेक्ट बनाते हैं"]}, scores:[1,2,3,4] },
  { cat:'LI', en:"In the last 12 months, how many hours did you invest in structured learning?", hi:"पिछले 12 महीनों में आपने structured learning में कितने घंटे लगाए?", opts:{en:["Zero hours","Less than 20 hours","20–100 hours","More than 100 hours"],hi:["शून्य घंटे","20 घंटे से कम","20–100 घंटे","100 घंटे से अधिक"]}, scores:[1,2,3,4] },
  { cat:'LI', en:"When did you last deeply study a topic specifically to improve your career or income?", hi:"आपने आखिरी बार कब किसी विषय को career या income सुधारने के लिए गहराई से पढ़ा?", opts:{en:["Never","Over a year ago","3–6 months ago","In the last 3 months"],hi:["कभी नहीं","एक साल से अधिक पहले","3–6 महीने पहले","पिछले 3 महीनों में"]}, scores:[1,2,3,4] },
  { cat:'DQ', en:"The decisions you make daily typically impact:", hi:"आप जो रोज़ निर्णय लेते हैं उनका असर किस पर पड़ता है?", opts:{en:["Only myself","My immediate family","A team or group of people","Many people, a business, or a system"],hi:["सिर्फ मुझ पर","मेरे परिवार पर","एक टीम या समूह पर","कई लोगों, व्यवसाय या सिस्टम पर"]}, scores:[1,2,3,4] },
  { cat:'DQ', en:"Your income currently comes from:", hi:"आपकी आय वर्तमान में कहाँ से आती है?", opts:{en:["One job or source only","Primary job + occasional extra work","2–3 different income sources","Multiple assets, systems, or businesses"],hi:["केवल एक नौकरी या स्रोत","मुख्य नौकरी + कभी-कभी अतिरिक्त काम","2–3 अलग-अलग आय स्रोत","कई assets, systems या businesses"]}, scores:[1,2,3,4] },
  { cat:'RA', en:"The biggest risk you took in the last 3 years to improve your life was:", hi:"पिछले 3 साल में जीवन सुधारने के लिए आपने जो सबसे बड़ा जोखिम लिया वो था:", opts:{en:["I took no risk — stayed comfortable","A small risk with minimal stakes","Changed career path or invested in new skills","Started a business or made a major life shift"],hi:["कोई जोखिम नहीं लिया — comfortable रहे","कम stakes वाला छोटा जोखिम","Career बदला या नई skills में निवेश किया","Business शुरू किया या बड़ा जीवन बदलाव किया"]}, scores:[1,2,3,4] },
  { cat:'RA', en:"When a high-reward opportunity appears that requires leaving your comfort zone:", hi:"जब कोई high-reward opportunity आती है जिसके लिए comfort zone छोड़ना पड़े:", opts:{en:["I avoid it — safety first","I think about it but rarely act","I act if the timing feels right","I actively seek such opportunities"],hi:["मैं avoid करता हूँ — safety पहले","सोचता हूँ लेकिन कम ही act करता हूँ","सही समय लगे तो act करता हूँ","मैं ऐसे opportunities actively ढूंढता हूँ"]}, scores:[1,2,3,4] },
  { cat:'DQ', en:"When you face a serious problem, your first instinct is:", hi:"जब कोई गंभीर समस्या आती है, आपकी पहली प्रवृत्ति क्या होती है?", opts:{en:["Find a quick fix to make it go away","Identify the root cause","Understand how the whole system created this problem","Analyze root cause, system, AND long-term implications"],hi:["जल्दी fix ढूंढो ताकि चली जाए","मूल कारण identify करो","पूरे system को समझो जिसने यह बनाया","मूल कारण + system + long-term implications सब analyze करो"]}, scores:[1,2,3,4] },
  { cat:'SA', en:"When someone presents strong evidence that directly contradicts your belief:", hi:"जब कोई strong evidence के साथ आपके विश्वास को चुनौती देता है:", opts:{en:["I dismiss it — my belief stands","I get defensive and argue","I consider it but change slowly","I genuinely reconsider and update my thinking"],hi:["मैं dismiss करता हूँ — मेरा विश्वास कायम है","Defensive हो जाता हूँ और argue करता हूँ","Consider करता हूँ लेकिन धीरे-धीरे बदलता हूँ","वास्तव में reconsider करता हूँ और सोच अपडेट करता हूँ"]}, scores:[1,2,3,4] },
  { cat:'LI', en:"Where does most of your useful knowledge and learning come from?", hi:"आपकी अधिकांश उपयोगी जानकारी और learning कहाँ से आती है?", opts:{en:["Random conversations and hearsay","Social media and YouTube","Books, courses, or structured content","Deliberate learning systems with mentors or peers"],hi:["Random conversations","Social media और YouTube","किताबें, courses या structured content","Mentors या peers के साथ deliberate learning systems"]}, scores:[1,2,3,4] },
  { cat:'LI', en:"How frequently do you deliberately upgrade a professional skill?", hi:"आप कितनी बार जानबूझकर कोई professional skill upgrade करते हैं?", opts:{en:["I don't — skills are fine as they are","Rarely, maybe once in 2–3 years","Once a year or so","Every few months — continuous improvement"],hi:["नहीं — skills ठीक हैं जैसी हैं","कभी-कभी, शायद 2–3 साल में एक बार","साल में एक बार","हर कुछ महीनों में — continuous improvement"]}, scores:[1,2,3,4] },
  { cat:'DQ', en:"Your longest planning horizon for your own life is:", hi:"आपके अपने जीवन के लिए सबसे लंबा planning horizon क्या है?", opts:{en:["Next few weeks or months","Next 1–2 years","Next 5 years","10+ years with clear milestones"],hi:["अगले कुछ हफ्ते या महीने","अगले 1–2 साल","अगले 5 साल","10+ साल स्पष्ट milestones के साथ"]}, scores:[1,2,3,4] },
  { cat:'GM', en:"How many specific, written-down major life goals do you currently have?", hi:"इस समय आपके कितने specific, लिखे हुए बड़े जीवन लक्ष्य हैं?", opts:{en:["None — I live in the present","1–2 vague ideas","3–5 clearly defined goals","More than 5 with action plans"],hi:["कोई नहीं — मैं वर्तमान में जीता हूँ","1–2 अस्पष्ट विचार","3–5 clearly defined goals","5 से अधिक action plans के साथ"]}, scores:[1,2,3,4] },
  { cat:'SA', en:"How often do you genuinely question whether your current thinking is wrong?", hi:"आप कितनी बार वास्तव में सवाल करते हैं कि आपकी सोच गलत हो सकती है?", opts:{en:["Rarely — I trust my thinking","Sometimes, when forced by events","Regularly as part of reflection","Constantly — I treat my beliefs as hypotheses"],hi:["कभी कम — मुझे अपनी सोच पर भरोसा है","कभी-कभी, जब events मजबूर करें","नियमित रूप से reflection के हिस्से के तौर पर","लगातार — मैं अपने beliefs को hypotheses मानता हूँ"]}, scores:[1,2,3,4] },
  { cat:'SA', en:"When did you last openly and specifically admit a mistake to someone?", hi:"आपने आखिरी बार किसी के सामने खुलकर और specifically कोई गलती कब स्वीकार की?", opts:{en:["I avoid admitting mistakes","A long time ago — it's uncomfortable","A few months ago","Recently — I do this regularly"],hi:["मैं गलतियाँ स्वीकार करने से बचता हूँ","बहुत समय पहले — यह uncomfortable है","कुछ महीने पहले","हाल ही में — मैं यह नियमित रूप से करता हूँ"]}, scores:[1,2,3,4] },
  { cat:'GM', en:"When your life becomes comfortable and stable, you typically:", hi:"जब आपका जीवन comfortable और stable हो जाता है, तो आप सामान्यतः:", opts:{en:["Enjoy it and protect that comfort","Make small improvements to maintain it","Immediately start looking for the next growth challenge","Deliberately create disruption to force higher growth"],hi:["उसे enjoy करते हैं और protect करते हैं","उसे बनाए रखने के लिए छोटे सुधार करते हैं","तुरंत अगला growth challenge ढूंढते हैं","जानबूझकर disruption create करते हैं higher growth के लिए"]}, scores:[1,2,3,4] },
  { cat:'GM', en:"What primarily drives your actions and decisions in life?", hi:"जीवन में आपके actions और decisions को मुख्य रूप से क्या drive करता है?", opts:{en:["Security — avoiding loss and risk","Stability — keeping things predictable","Growth — consistently becoming better","Impact — changing systems and creating legacy"],hi:["Security — नुकसान और जोखिम से बचना","Stability — चीज़ें predictable रखना","Growth — लगातार बेहतर बनना","Impact — systems बदलना और legacy बनाना"]}, scores:[1,2,3,4] }
];

// ============================================================
// TWO-LEVEL CROSS-TALLY ALGORITHM
// Level 1: Form Reality Score (what your life actually shows)
// Level 2: Question Self-Perception Score (how you see yourself)
// Gap = Hidden Potential
// ============================================================

function calcRealityScore(profile) {
  // Scores life reality from form data — 0 to 100
  // Low income + low savings + low free time investment = low reality score
  let score = 50; // baseline

  const income = profile.income || '';
  const incexp = profile.incexp || '';
  const freetime = profile.freetime || '';
  const age = profile.age || '';
  const prof = profile.prof || '';

  // INCOME REALITY (max +/-20)
  if (income.includes('Below') || income.includes('से कम')) score -= 18;
  else if (income.includes('20k') || income.includes('20k')) score -= 8;
  else if (income.includes('50k') || income.includes('50k')) score += 5;
  else if (income.includes('Above') || income.includes('से अधिक')) score += 18;

  // FINANCIAL DISCIPLINE — income:expense ratio (max +/-20)
  if (incexp.includes('100, Spend 100') || incexp.includes('100, खर्च 100')) score -= 20;
  else if (incexp.includes('100, Spend 90') || incexp.includes('100, खर्च 90')) score -= 10;
  else if (incexp.includes('100, Spend 50') || incexp.includes('100, खर्च 50')) score += 8;
  else if (incexp.includes('100, Spend 20') || incexp.includes('100, खर्च 20')) score += 20;

  // FREE TIME USAGE REALITY (max +/-15)
  if (freetime.includes('Less than') || freetime.includes('से कम')) score -= 5;
  else if (freetime.includes('1–3')) score += 0;
  else if (freetime.includes('3–5')) score += 8;
  else if (freetime.includes('More than') || freetime.includes('से अधिक')) score += 14;

  // AGE vs INCOME mismatch penalty (reality check)
  if ((age.includes('36–50') || age.includes('50+')) && (income.includes('Below') || income.includes('से कम'))) {
    score -= 15; // older age, still very low income = stagnation signal
  }

  // PROFESSION context
  if (prof.includes('Student') || prof.includes('छात्र')) score += 5; // student baseline different
  if (prof.includes('Business') || prof.includes('व्यवसाय')) score += 8;

  return Math.max(5, Math.min(95, score));
}

function calcPerceptionScore(answers) {
  // Raw self-perception from 20 questions — 0 to 100
  let raw = 0;
  AQ.forEach((q, i) => {
    if (answers[i] !== undefined) raw += q.scores[answers[i]];
  });
  // raw is 20–80, normalize to 0–100
  return Math.round(((raw - 20) / 60) * 100);
}

function calcCategoryScores(answers) {
  const catRaw = { GM:[], LI:[], DQ:[], RA:[], SA:[] };
  AQ.forEach((q, i) => {
    if (answers[i] !== undefined) catRaw[q.cat].push(q.scores[answers[i]]);
  });
  const catPct = {};
  Object.keys(catRaw).forEach(cat => {
    const arr = catRaw[cat];
    if (arr.length) catPct[cat] = Math.round(((arr.reduce((a,b)=>a+b,0)/arr.length) - 1) / 3 * 100);
    else catPct[cat] = 0;
  });
  return catPct;
}

function calcContradictionPenalty(answers, profile) {
  let penalty = 0;

  // === LEVEL 1: FORM × QUESTION CROSS-TALLY ===
  const income = profile.income || '';
  const incexp = profile.incexp || '';
  const freetime = profile.freetime || '';
  const age = profile.age || '';

  // Form: zero savings + Q says "opportunity seeker"
  if ((incexp.includes('Spend 100') || incexp.includes('खर्च 100')) && answers[9] === 3) penalty += 8;
  // Form: below 20k income + Q says "already have multiple income sources"
  if ((income.includes('Below') || income.includes('से कम')) && answers[7] >= 2) penalty += 7;
  // Form: 5hr+ free time + Q says "no time to learn"
  if ((freetime.includes('More than') || freetime.includes('से अधिक')) && answers[4] <= 1) penalty += 8;
  // Form: age 36-50 + below 20k + Q says "major income growth in last 5 years"
  if ((age.includes('36–50') || age.includes('50+')) && (income.includes('Below') || income.includes('से कम')) && answers[2] >= 3) penalty += 9;
  // Form: 100% spender + Q claims "long-term planner (10yr)"
  if ((incexp.includes('Spend 100') || incexp.includes('खर्च 100')) && answers[14] === 3) penalty += 7;
  // Form: no free time + Q says "consistently builds skills"
  if ((freetime.includes('Less than') || freetime.includes('से कम')) && answers[3] === 3) penalty += 6;

  // === LEVEL 2: QUESTION × QUESTION CROSS-TALLY ===
  // High aspiration (Q2) but no actual learning (Q5)
  if (answers[1] >= 3 && answers[4] <= 1) penalty += 8;
  // Claims open to change (Q12) but never admits mistakes (Q18)
  if (answers[11] >= 3 && answers[17] === 0) penalty += 9;
  // Wants opportunity (Q10) but took zero risk (Q9)
  if (answers[9] >= 3 && answers[8] === 0) penalty += 7;
  // 10-yr planner (Q15) but zero written goals (Q16)
  if (answers[14] >= 3 && answers[15] === 0) penalty += 8;
  // Systems thinker (Q11) but random info source (Q13)
  if (answers[10] >= 3 && answers[12] === 0) penalty += 6;
  // Claims self-questioning (Q17) but dismisses challenge (Q12)
  if (answers[16] >= 3 && answers[11] === 0) penalty += 7;
  // Learns a lot (Q5) but never upgrades skills (Q14)
  if (answers[4] >= 3 && answers[13] === 0) penalty += 6;
  // Motivated by impact (Q20) but decisions only affect self (Q7)
  if (answers[19] === 3 && answers[6] === 0) penalty += 5;

  return penalty;
}

function calcFinalScore(answers, profile) {
  const realityScore = calcRealityScore(profile);          // 0-100
  const rawPerception = calcPerceptionScore(answers);       // 0-100 (raw, no penalty)
  const penalty = calcContradictionPenalty(answers, profile); // deducted from perception

  // Adjusted perception (penalized for contradictions)
  const adjustedPerception = Math.max(10, rawPerception - penalty);

  // Gap = perception ABOVE reality = hidden potential being wasted
  const gap = Math.max(0, adjustedPerception - realityScore);
  const gapPct = Math.round((gap / 90) * 100); // normalize gap to %

  // Hidden potential = gap (how much above reality they think they are)
  // But we also add a base hidden potential everyone has
  const baseHidden = Math.max(0, 60 - realityScore * 0.4); // lower reality = more base hidden
  const hiddenPotential = Math.min(90, Math.round(gapPct * 0.6 + baseHidden));

  // Used potential = 100 - hidden
  const usedPotential = 100 - hiddenPotential;

  // GCS = reality-anchored score × 10
  const gcs = Math.round((realityScore / 100) * 1000);

  // Category breakdown from questions
  const catPct = calcCategoryScores(answers);
  const weakCat = Object.entries(catPct).sort((a,b) => a[1]-b[1])[0][0];

  // Gap level for insight message
  const gapLevel = gapPct >= 40 ? 'high' : gapPct >= 20 ? 'medium' : 'low';

  return { realityScore, adjustedPerception, rawPerception, gap: gapPct, hiddenPotential, usedPotential, gcs, catPct, weakCat, gapLevel, penalty };
}

// ===== LANG TOGGLE =====
function setAuditLang(lang) {
  auditLang = lang;
  ['EN','HI'].forEach(l => {
    const btn = document.getElementById('btn'+l);
    if(!btn) return;
    const active = l === lang.toUpperCase();
    btn.style.background = active ? '#C9A84C' : 'transparent';
    btn.style.color = active ? '#060f1e' : '#8A97B8';
  });
  if(auditStep==='welcome') renderWelcome();
  else if(auditStep==='form') renderAuditForm();
  else if(auditStep==='q') renderQuestion(auditCurrent);
  else if(auditStep==='result') renderResult();
}

function openAudit() {
  const panel = document.getElementById('auditPanel');
  panel.style.display = 'block';
  document.body.style.overflow = 'hidden';
  auditStep='welcome'; auditAnswers={}; auditCurrent=0; auditProfile={};
  renderWelcome();
}
function closeAudit() {
  document.getElementById('auditPanel').style.display = 'none';
  document.body.style.overflow = '';
}

// ===== WELCOME =====
function renderWelcome() {
  auditStep = 'welcome';
  const t = AT[auditLang];
  document.getElementById('auditProgressBar').style.display = 'none';
  document.getElementById('auditProgressText').style.display = 'none';
  document.getElementById('auditBody').innerHTML = `
    <div style="max-width:660px;width:100%;text-align:center;padding:2rem 1rem;">
      <div style="width:72px;height:72px;border:1px solid rgba(201,168,76,0.35);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 2rem;background:rgba(201,168,76,0.07);font-size:1.8rem;">🧠</div>
      <div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.25em;text-transform:uppercase;margin-bottom:1.2rem;">GITA · Free Thinking Audit</div>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2.2rem,5vw,3.4rem);font-weight:300;color:#fff;line-height:1.25;margin-bottom:1.5rem;">${t.welcomeTitle}</h2>
      <p style="font-size:1.1rem;color:#8A97B8;line-height:1.9;max-width:540px;margin:0 auto 2.5rem;">${t.welcomeSub}</p>
      <button onclick="renderAuditForm()" style="background:#C9A84C;color:#060f1e;border:none;padding:1.2rem 3.5rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.06em;font-family:'Cormorant Garamond',serif;">${t.welcomeBtn}</button>
      <p style="font-size:0.82rem;color:#555;margin-top:1.2rem;letter-spacing:0.1em;">${t.welcomeNote}</p>
    </div>`;
}

// ===== FORM =====
function renderAuditForm() {
  auditStep = 'form';
  const t = AT[auditLang];
  document.getElementById('auditProgressBar').style.display = 'none';
  document.getElementById('auditProgressText').style.display = 'none';
  const SS='width:100%;box-sizing:border-box;background:#0d1b2e;border:1px solid rgba(201,168,76,0.22);color:#D4DFF0;padding:0.75rem 1rem;font-size:1rem;font-family:inherit;outline:none;cursor:pointer;';
  const IS='width:100%;box-sizing:border-box;background:#0d1b2e;border:1px solid rgba(201,168,76,0.22);color:#D4DFF0;padding:0.75rem 1rem;font-size:1rem;font-family:inherit;outline:none;';
  const LS='font-size:0.78rem;color:#8A97B8;letter-spacing:0.1em;text-transform:uppercase;display:block;margin-bottom:0.4rem;';
  const WS='margin-bottom:1.1rem;';
  const sel=(lb,id,opts)=>`<div style="${WS}"><label style="${LS}">${lb}</label><select id="${id}" style="${SS}"><option value="" style="background:#0d1b2e;color:#555;">— select —</option>${opts.map(o=>`<option value="${o}" style="background:#0d1b2e;color:#D4DFF0;">${o}</option>`).join('')}</select></div>`;
  const inp=(lb,id,ty,ph)=>`<div style="${WS}"><label style="${LS}">${lb}</label><input id="${id}" type="${ty}" placeholder="${ph}" style="${IS}"/></div>`;
  document.getElementById('auditBody').innerHTML = `
    <div style="max-width:580px;width:100%;padding:0.5rem;">
      <div style="font-size:0.75rem;color:#C9A84C;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:0.8rem;">Step 1 of 3 · Reality Baseline</div>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:300;color:#fff;margin-bottom:0.4rem;">${t.formTitle}</h2>
      <p style="font-size:0.95rem;color:#8A97B8;margin-bottom:1.5rem;">${t.formSub}</p>
      ${inp(t.name,'af_name','text',t.namePh)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
        <div>${inp(t.email,'af_email','email',t.emailPh)}</div>
        <div>${inp(t.phone,'af_phone','tel',t.phonePh)}</div>
        <div>${sel(t.gender,'af_gender',t.genderOpts)}</div>
        <div>${sel(t.age,'af_age',t.ageOpts)}</div>
      </div>
      ${sel(t.profession,'af_prof',t.profOpts)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
        <div>${sel(t.income,'af_income',t.incomeOpts)}</div>
        <div>${sel(t.incexp,'af_incexp',t.incexpOpts)}</div>
      </div>
      ${sel(t.freetime,'af_freetime',t.freetimeOpts)}
      <div id="formErr" style="display:none;color:#ff6060;font-size:0.88rem;padding:0.6rem 1rem;background:rgba(255,80,80,0.08);border:1px solid rgba(255,80,80,0.2);margin-bottom:0.8rem;"></div>
      <button onclick="submitAuditForm()" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.1rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;font-family:'Cormorant Garamond',serif;">${t.startBtn}</button>
    </div>`;
}

function submitAuditForm() {
  const g=id=>(document.getElementById(id)||{}).value||'';
  const name=g('af_name').trim(), email=g('af_email').trim(), phone=g('af_phone').trim();
  const err=document.getElementById('formErr');
  if(!name||!email||!phone){ err.style.display='block'; err.textContent=auditLang==='en'?'⚠  Please fill Name, Email and Phone.':'⚠  कृपया नाम, Email और फोन भरें।'; return; }
  err.style.display='none';
  auditProfile={name,email,phone,gender:g('af_gender'),age:g('af_age'),prof:g('af_prof'),income:g('af_income'),incexp:g('af_incexp'),freetime:g('af_freetime')};
  auditCurrent=0; auditAnswers={};
  renderQuestion(0);
}

// ===== QUESTION — AUTO-ADVANCE =====
function renderQuestion(idx) {
  auditStep='q'; auditCurrent=idx;
  const t=AT[auditLang], q=AQ[idx], total=AQ.length;
  document.getElementById('auditProgressBar').style.display='block';
  document.getElementById('auditProgressText').style.display='block';
  document.getElementById('auditProgressFill').style.width=Math.round((idx/total)*100)+'%';
  document.getElementById('auditProgressText').textContent=(idx+1)+' / '+total;
  const opts=q.opts[auditLang], letters=['A','B','C','D'], selected=auditAnswers[idx], isLast=idx===total-1;
  const catColors={GM:'#50C878',LI:'#4A90E2',DQ:'#7B6CF6',RA:'#FF7B54',SA:'#FF6B9D'};
  const catC=catColors[q.cat]||'#C9A84C';
  document.getElementById('auditBody').innerHTML=`
    <div style="max-width:680px;width:100%;padding:0.5rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.2rem;flex-wrap:wrap;gap:0.5rem;">
        <div style="font-size:0.75rem;color:#C9A84C;letter-spacing:0.2em;text-transform:uppercase;">Q${idx+1} of ${total}</div>
        <div style="font-size:0.65rem;font-weight:700;letter-spacing:0.1em;padding:0.25rem 0.7rem;border:1px solid ${catC};color:${catC};text-transform:uppercase;">${t.cats[q.cat]}</div>
      </div>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.25rem,2.8vw,1.75rem);font-weight:300;color:#fff;line-height:1.5;margin-bottom:1.5rem;">${q[auditLang]}</h3>
      <div style="display:flex;flex-direction:column;gap:0.55rem;margin-bottom:1.4rem;">
        ${opts.map((o,i)=>{const isSel=selected===i;return`<div onclick="selectAuditOpt(${idx},${i},${isLast})" style="display:flex;align-items:center;gap:1rem;padding:0.75rem 1.2rem;background:${isSel?'rgba(201,168,76,0.1)':'rgba(255,255,255,0.02)'};border:1px solid ${isSel?'rgba(201,168,76,0.55)':'rgba(255,255,255,0.07)'};border-left:3px solid ${isSel?'#C9A84C':'transparent'};cursor:pointer;"><div style="min-width:30px;height:30px;border:1px solid ${isSel?'#C9A84C':'rgba(255,255,255,0.12)'};display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:${isSel?'#C9A84C':'#555'};flex-shrink:0;font-family:'Cormorant Garamond',serif;">${letters[i]}</div><span style="font-size:1rem;color:${isSel?'#fff':'#D4DFF0'};line-height:1.4;font-weight:${isSel?'500':'400'};">${o}</span>${isSel?'<div style="margin-left:auto;color:#C9A84C;font-size:1rem;">✓</div>':''}</div>`;}).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        ${idx>0?`<button onclick="renderQuestion(${idx-1})" style="background:transparent;border:1px solid rgba(255,255,255,0.1);color:#8A97B8;padding:0.7rem 1.5rem;font-size:0.95rem;cursor:pointer;font-family:inherit;">${t.prevBtn}</button>`:'<div></div>'}
        <div style="font-size:0.75rem;color:#555;">${auditLang==='en'?'Tap an option to auto-advance':'विकल्प चुनते ही अगला सवाल आएगा'}</div>
      </div>
    </div>`;
}

function selectAuditOpt(qIdx, optIdx, isLast) {
  auditAnswers[qIdx]=optIdx;
  renderQuestion(qIdx);
  setTimeout(()=>{ if(isLast) renderResult(); else renderQuestion(qIdx+1); }, 380);
}

// ===== RESULT =====
function renderResult() {
  auditStep='result';
  const t=AT[auditLang];
  const sc=calcFinalScore(auditAnswers, auditProfile);
  const name=auditProfile.name||'';
  document.getElementById('auditProgressBar').style.display='block';
  document.getElementById('auditProgressFill').style.width='100%';
  document.getElementById('auditProgressText').style.display='none';

  const level=sc.usedPotential<=30?(auditLang==='en'?'Dormant Thinker':'सुप्त विचारक')
    :sc.usedPotential<=50?(auditLang==='en'?'Developing Thinker':'विकासशील विचारक')
    :sc.usedPotential<=70?(auditLang==='en'?'Active Thinker':'सक्रिय विचारक')
    :(auditLang==='en'?'Advanced Thinker':'उन्नत विचारक');

  const catColors={GM:'#50C878',LI:'#4A90E2',DQ:'#7B6CF6',RA:'#FF7B54',SA:'#FF6B9D'};
  const catBars=Object.entries(sc.catPct).map(([cat,pct])=>`
    <div style="margin-bottom:0.65rem;">
      <div style="display:flex;justify-content:space-between;margin-bottom:0.2rem;">
        <span style="font-size:0.75rem;color:#8A97B8;">${t.cats[cat]}</span>
        <span style="font-size:0.75rem;color:${catColors[cat]};font-weight:700;">${pct}%</span>
      </div>
      <div style="height:5px;background:rgba(255,255,255,0.05);">
        <div style="height:100%;background:${catColors[cat]};width:${pct}%;"></div>
      </div>
    </div>`).join('');

  // Gap visual bar
  const rPct=sc.realityScore, pPct=Math.min(100,sc.adjustedPerception);

  document.getElementById('auditBody').innerHTML=`
    <div style="max-width:700px;width:100%;padding:0.5rem;">
      <div style="font-size:0.75rem;color:#C9A84C;letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;text-align:center;">${t.resultTitle}</div>

      <!-- SCORE CARD -->
      <div style="text-align:center;padding:2rem 1.5rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.18);margin-bottom:1rem;position:relative;overflow:hidden;">
        <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 0%,rgba(201,168,76,0.07),transparent 60%);pointer-events:none;"></div>
        <div style="position:relative;">
          <div style="font-size:0.85rem;color:#8A97B8;margin-bottom:0.4rem;">${name?name+' — ':''}${t.resultUsed}</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:clamp(4rem,12vw,6rem);color:#C9A84C;font-weight:600;line-height:1;">${sc.usedPotential}%</div>
          <div style="font-size:0.8rem;color:#555;margin:0.3rem 0 1.2rem;letter-spacing:0.15em;text-transform:uppercase;">${level}</div>
          <div style="width:100%;height:8px;background:rgba(255,255,255,0.05);max-width:380px;margin:0 auto 1.5rem;">
            <div style="height:100%;background:linear-gradient(90deg,#C9A84C,#E8C87A);width:${sc.usedPotential}%;"></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1px 1fr 1px 1fr;max-width:480px;margin:0 auto;">
            <div style="padding:0.5rem;"><div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;line-height:1;">${sc.usedPotential}%</div><div style="font-size:0.62rem;color:#8A97B8;letter-spacing:0.08em;text-transform:uppercase;margin-top:0.2rem;">${t.resultUsed}</div></div>
            <div style="background:rgba(201,168,76,0.12);"></div>
            <div style="padding:0.5rem;"><div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;line-height:1;">${sc.hiddenPotential}%</div><div style="font-size:0.62rem;color:#8A97B8;letter-spacing:0.08em;text-transform:uppercase;margin-top:0.2rem;">${t.resultHidden}</div></div>
            <div style="background:rgba(201,168,76,0.12);"></div>
            <div style="padding:0.5rem;"><div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#7B9FE0;line-height:1;">${sc.gcs}</div><div style="font-size:0.62rem;color:#8A97B8;letter-spacing:0.08em;text-transform:uppercase;margin-top:0.2rem;">${t.resultGCS}</div></div>
          </div>
        </div>
      </div>

      <!-- REALITY vs PERCEPTION GAP -->
      <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);margin-bottom:1rem;">
        <div style="font-size:0.72rem;color:#C9A84C;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:1rem;">${t.gapLabel}</div>
        <div style="margin-bottom:0.6rem;">
          <div style="display:flex;justify-content:space-between;margin-bottom:0.25rem;">
            <span style="font-size:0.75rem;color:#8A97B8;">${t.realityLabel}</span>
            <span style="font-size:0.75rem;color:#C9A84C;font-weight:700;">${rPct}%</span>
          </div>
          <div style="height:8px;background:rgba(255,255,255,0.04);">
            <div style="height:100%;background:#C9A84C;width:${rPct}%;"></div>
          </div>
        </div>
        <div style="margin-bottom:0.8rem;">
          <div style="display:flex;justify-content:space-between;margin-bottom:0.25rem;">
            <span style="font-size:0.75rem;color:#8A97B8;">${t.perceptionLabel}</span>
            <span style="font-size:0.75rem;color:#7B9FE0;font-weight:700;">${pPct}%</span>
          </div>
          <div style="height:8px;background:rgba(255,255,255,0.04);">
            <div style="height:100%;background:#7B9FE0;width:${pPct}%;"></div>
          </div>
        </div>
        <div style="padding:0.8rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;font-size:0.82rem;color:#D4DFF0;line-height:1.6;">${t.gapInsight[sc.gapLevel]}</div>
        <div style="font-size:0.72rem;color:#555;margin-top:0.6rem;">${t.gapDesc}</div>
      </div>

      <!-- CATEGORY BREAKDOWN -->
      <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);margin-bottom:1rem;">
        <div style="font-size:0.72rem;color:#C9A84C;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:1rem;">${auditLang==='en'?'Thinking Profile Breakdown':'Thinking Profile विश्लेषण'}</div>
        ${catBars}
        <div style="margin-top:0.8rem;padding:0.7rem 0.9rem;background:rgba(255,80,80,0.06);border-left:3px solid #ff8080;">
          <span style="font-size:0.75rem;color:#ff8080;font-weight:700;">${auditLang==='en'?'Weakest Area:':'सबसे कमज़ोर:'} ${t.cats[sc.weakCat]}</span>
          <span style="font-size:0.75rem;color:#8A97B8;margin-left:0.4rem;">— ${t.catDesc[sc.weakCat]}</span>
        </div>
      </div>

      <!-- HIDDEN POTENTIAL CTA -->
      <div style="padding:1.4rem 1.5rem;background:rgba(255,60,60,0.04);border:1px solid rgba(255,80,80,0.15);margin-bottom:1rem;text-align:center;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;">
          ${auditLang==='en'?'Your hidden potential of':'आपकी'} <strong style="color:#ff8080;font-size:1.6rem;">${sc.hiddenPotential}%</strong> ${t.resultHidden} — <em style="color:#8A97B8;">${t.resultTagline}</em>
        </p>
        <p style="font-size:0.9rem;color:#8A97B8;margin-top:0.8rem;line-height:1.7;">${sc.hiddenPotential}% ${t.endMsg2}</p>
      </div>

      <!-- INTEREST -->
      <div style="margin-bottom:1rem;">
        <p style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.7rem;">${t.interestedLabel}</p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          ${t.interestedOpts.map(o=>`<div onclick="toggleAuditInterest(this)" style="padding:0.6rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);color:#D4DFF0;font-size:0.92rem;cursor:pointer;">${o}</div>`).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:0.8rem;">
        <button onclick="submitAuditLead(this)" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">🎯 ${t.resultCTA1}</button>
        <button onclick="openMega('audit');closeAudit();" style="width:100%;background:transparent;border:1px solid rgba(201,168,76,0.3);color:#D4DFF0;padding:1rem;font-size:0.95rem;cursor:pointer;font-family:inherit;">${t.resultCTA2}</button>
      </div>
      <div id="auditLeadConfirm" style="display:none;text-align:center;margin-top:1rem;padding:1rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.2);">
        <p style="font-size:0.95rem;color:#C9A84C;">✓ ${auditLang==='en'?'Registered! Our team will contact you shortly.':'Registration हो गया! हम जल्द संपर्क करेंगे।'}</p>
      </div>
    </div>`;
}

function toggleAuditInterest(el) {
  const active=el.getAttribute('data-active')==='1';
  if(active){el.removeAttribute('data-active');el.style.background='rgba(255,255,255,0.02)';el.style.borderColor='rgba(201,168,76,0.2)';el.style.color='#D4DFF0';}
  else{el.setAttribute('data-active','1');el.style.background='rgba(201,168,76,0.12)';el.style.borderColor='#C9A84C';el.style.color='#C9A84C';}
}
function submitAuditLead(btn) {
  if(btn){btn.textContent='✓ Registered!';btn.style.background='rgba(201,168,76,0.35)';}
  const c=document.getElementById('auditLeadConfirm');
  if(c){c.style.display='block';c.scrollIntoView({behavior:'smooth',block:'nearest'});}
}

/* --- chunk --- */

function showServes(tab) {
  document.querySelectorAll('.serves-panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.serves-tab').forEach(t => t.classList.remove('active-tab'));
  document.getElementById('serves-' + tab).style.display = 'block';
  document.getElementById('tab-' + tab).classList.add('active-tab');
}

/* --- chunk --- */

function openLoginPopup() {
  document.getElementById('loginPopup').style.display = 'block';
  document.getElementById('loginOverlay').style.display = 'block';
}
function closeLoginPopup() {
  document.getElementById('loginPopup').style.display = 'none';
  document.getElementById('loginOverlay').style.display = 'none';
}
function closeLoginIfOutside(e) {
  if (e.target === document.getElementById('loginOverlay')) closeLoginPopup();
}

/* --- chunk --- */

// Custom Cursor
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
document.addEventListener('mousemove', (e) => {
  const cx = e.clientX, cy = e.clientY;
  const t = e.target;
  const isClickable = !!(t && t.closest('a, button, [onclick]'));
  const sc = isClickable ? 1.6 : 1;
  cursor.style.transform = `translate(${cx - 5}px, ${cy - 5}px) scale(${sc})`;
  follower.style.opacity = isClickable ? '0.9' : '0.6';
  follower.style.transform = `translate(${cx - 16}px, ${cy - 16}px)`;
});

// Nav scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.padding = window.scrollY > 50 ? '0.8rem 4rem' : '1.2rem 4rem';
});

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

// Stats are concept-based, no counter animation needed

// Partner tabs
function showPartner(id) {
  document.querySelectorAll('.partner-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.partner-tab').forEach(el => el.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.target.classList.add('active');
}
function showPartnerDirect(id) {
  document.querySelectorAll('.partner-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.partner-tab').forEach(el => el.classList.remove('active'));
  const content = document.getElementById(id);
  if (content) content.classList.add('active');
  document.querySelectorAll('.partner-tab').forEach(tab => {
    if (tab.onclick && tab.onclick.toString().includes(id)) tab.classList.add('active');
  });
}

// FAQ Toggle
function toggleFaq(el) {
  const isOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(item => item.classList.remove('open'));
  if (!isOpen) el.classList.add('open');
}

// Mobile menu
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
  links.style.flexDirection = 'column';
  links.style.position = 'absolute';
  links.style.top = '70px';
  links.style.left = '0';
  links.style.right = '0';
  links.style.background = 'rgba(6,15,30,0.98)';
  links.style.padding = '2rem';
  links.style.gap = '1.5rem';
}

/* --- chunk --- */

const detailData = {
  institute: {
    gcs: {
      tag:"Global Institute of Thinking Audit",
      title:"GCS Score — Your Cognitive CIBIL",
      sub:"Global Cognitive Standard · 0 to 1000",
      desc:"Just as CIBIL scores define your financial credibility, your GCS Score defines your cognitive credibility. It is a standardised, 0–1000 score across 7 dimensions of thinking quality — measurable, comparable and improvable.",
      points:[
        "7 Dimensions: Critical Thinking, Systemic Thinking, Creative Thinking, Ethical Reasoning, Decision Quality, Cognitive Agility, Meta-Cognition",
        "Scores are percentile-ranked globally — you know exactly where you stand",
        "Portable: share on LinkedIn, resumes, institutional profiles",
        "Re-auditable: track improvement over time",
        "Blockchain-verified: tamper-proof, lifetime accessible"
      ],
      cta:"Take Free Audit", ctaFn:"openAudit()"
    },
    audit: {
      tag:"Global Institute of Thinking Audit",
      title:"Certified Thinking Audit Reports",
      sub:"Individual · Team · Organizational",
      desc:"A GITA Certified Thinking Audit is a comprehensive, structured evaluation of thinking quality — going far beyond personality tests or IQ scores. It is the world's first standardized cognitive audit for real-world thinking.",
      points:[
        "Individual Audit: 20-page personal cognitive profile with strengths, gaps and a development roadmap",
        "Team Audit: collective cognitive health of a team — identifies collaboration and decision-making bottlenecks",
        "Organizational Audit: enterprise-wide thinking quality index with department-wise analysis",
        "All reports are GITA-certified and carry a unique verification ID",
        "Available in Standard (₹2,999), Professional (₹7,999) and Enterprise tiers"
      ],
      cta:"View Audit Services", ctaFn:"document.getElementById('services').scrollIntoView({behavior:'smooth'});closeDetail()"
    },
    org: {
      tag:"Global Institute of Thinking Audit",
      title:"Organizational Cognitive Health Index",
      sub:"For Companies, Institutions & Teams",
      desc:"The Organizational Cognitive Health Index (OCHI) is GITA's proprietary metric that measures the collective thinking quality of an organization — its ability to reason, decide, innovate and adapt as a unit.",
      points:[
        "Department-wise GCS breakdown: identify which teams think well and which need intervention",
        "Leadership thinking audit: executive-level cognitive benchmarking",
        "Hiring integration: use GCS as part of your talent assessment framework",
        "Annual cognitive health reports — trackable year on year",
        "Benchmarked against industry cognitive standards"
      ],
      cta:"Partner with GITA", ctaFn:"document.getElementById('gita-for').scrollIntoView({behavior:'smooth'});closeDetail()"
    },
    nci: {
      tag:"Global Institute of Thinking Audit",
      title:"National Cognitive Index (NCI)",
      sub:"GITA's Vision for Nations & Policy Bodies",
      desc:"The National Cognitive Index is GITA's most ambitious initiative — a country-level thinking quality score. Just as GDP measures economic health, the NCI measures the cognitive health of a nation's population.",
      points:[
        "State-wise and demographic cognitive profiling",
        "Policy-making insight: identify where educational thinking gaps are widest",
        "Supports national education reform with evidence-based cognitive data",
        "Comparable across countries — positions India in global cognitive rankings",
        "GITA is in early-stage research for NCI in partnership with academic institutions"
      ],
      cta:"Research Collaboration", ctaFn:"openContact();closeDetail()"
    },
    registry: {
      tag:"Global Institute of Thinking Audit",
      title:"GCS Public Verification Registry",
      sub:"The World's First Cognitive Credential Database",
      desc:"The GCS Registry is a publicly searchable, blockchain-backed database of all GITA-certified GCS scores. Employers, institutions and partners can verify any individual's cognitive credentials instantly — just like verifying a degree.",
      points:[
        "Unique GITA ID for every certified individual",
        "Blockchain-verified: scores cannot be forged or manipulated",
        "Employer-facing API: integrate GCS verification into your HR platform",
        "QR code on every certificate links to live registry entry",
        "Privacy-controlled: individuals decide what is publicly visible"
      ],
      cta:"Learn More", ctaFn:"openContact();closeDetail()"
    }
  },
  academy: {
    programs: {
      tag:"Global & Innovative Thinking Academy",
      title:"Certificate to Masters-level Programs",
      sub:"Structured Learning Pathways in Thinking",
      desc:"GITA Academy offers a full spectrum of structured learning programs — from short certification courses to advanced diploma and masters-equivalent programs — all built around the GCS framework and TPO methodology.",
      points:[
        "Certificate in Thinking Quality (CTQ) — 3 months, online/hybrid",
        "Diploma in Cognitive Leadership (DCL) — 6 months, intensive",
        "Advanced Thinking Practitioner (ATP) — 1 year, professional mastery",
        "Masters-equivalent Thinking Excellence Program (TEP) — for senior leaders",
        "All programs earn GCS credits and are blockchain-certified by GITA"
      ],
      cta:"Explore Programs", ctaFn:"document.getElementById('services').scrollIntoView({behavior:'smooth'});closeDetail()",
      accent:true
    },
    corporate: {
      tag:"Global & Innovative Thinking Academy",
      title:"Corporate Cohort & L&D Programs",
      sub:"Custom Thinking Training for Organizations",
      desc:"GITA Academy partners with corporations to design and deliver custom Learning & Development programs that build thinking quality at scale — from frontline teams to C-suite executives.",
      points:[
        "Custom cohort design: programs built around your organization's cognitive gaps",
        "On-site, hybrid and fully online delivery",
        "Pre and post GCS audit to measure ROI of training",
        "Certified L&D professionals can become GITA-licensed trainers",
        "Minimum cohort size: 20 participants. Enterprise pricing available"
      ],
      cta:"Corporate Partnership", ctaFn:"document.getElementById('gita-for').scrollIntoView({behavior:'smooth'});closeDetail()",
      accent:true
    },
    school: {
      tag:"Global & Innovative Thinking Academy",
      title:"Thinking Education — Schools to Universities",
      sub:"Building Thinking Habits from the Foundation",
      desc:"GITA Academy's School Program brings structured thinking education into K-12 classrooms — designed to complement existing curricula and build lifelong cognitive habits in students from an early age.",
      points:[
        "Age-appropriate GCS assessment from Grade 6 onwards",
        "Teacher training and GITA-certified educator credentials",
        "Thinking curriculum modules: compatible with CBSE, ICSE, IB and Cambridge boards",
        "School-level Cognitive Health Index — trackable annually",
        "MOU-based partnership with schools: co-branded recognition"
      ],
      cta:"School Partnership", ctaFn:"document.getElementById('gita-for').scrollIntoView({behavior:'smooth'});showPartnerDirect('academic');closeDetail()",
      accent:true
    },
    aiready: {
      tag:"Global & Innovative Thinking Academy",
      title:"AI-Era Cognitive Readiness Training",
      sub:"Thinking in the Age of Artificial Intelligence",
      desc:"As AI automates tasks, the premium on human thinking rises. GITA's AI-Era Readiness programs train individuals and organizations to think effectively alongside AI — not be replaced by it.",
      points:[
        "Module 1: Understanding AI's cognitive limitations vs. human strengths",
        "Module 2: Critical evaluation of AI-generated content and decisions",
        "Module 3: Human-AI collaboration thinking frameworks",
        "Module 4: Ethical reasoning in AI-assisted environments",
        "Outcome: AI Cognitive Readiness Certificate (GITA-ARC)"
      ],
      cta:"Register Interest", ctaFn:"openContact();closeDetail()",
      accent:true
    },
    tpo: {
      tag:"Global & Innovative Thinking Academy",
      title:"TPO — Thinking Process Optimization",
      sub:"Systematic Improvement of Cognitive Performance",
      desc:"TPO is GITA's flagship methodology — a structured framework for systematically improving how you think. Analogous to SEO for digital visibility, TPO optimizes your cognitive processes for quality, speed and consistency.",
      points:[
        "7-stage TPO process: Audit → Diagnose → Target → Train → Practice → Measure → Certify",
        "Personalised TPO roadmap based on your individual GCS profile",
        "Applicable at individual, team and organizational level",
        "Progress tracked through periodic re-audits and GCS delta scores",
        "TPO Certified Practitioner (TCP) credential for coaches and L&D professionals"
      ],
      cta:"Explore TPO", ctaFn:"document.getElementById('thinking-academy').scrollIntoView({behavior:'smooth'});closeDetail()",
      accent:true
    }
  }
};

function openDetail(type, key) {
  const d = detailData[type][key];
  const isAcademy = type === 'academy';
  const accentColor = isAcademy ? '#E8C87A' : 'var(--gold)';

  document.getElementById('detailTag').textContent = d.tag;
  document.getElementById('detailTag').style.color = accentColor;
  document.getElementById('detailTitle').textContent = d.title;
  document.getElementById('detailSub').textContent = d.sub;
  document.getElementById('detailSub').style.color = accentColor;
  document.getElementById('detailDesc').textContent = d.desc;

  const topEl = document.getElementById('detailTop');
  topEl.className = isAcademy ? 'detail-top academy' : 'detail-top';

  // Points
  const pointsEl = document.getElementById('detailPoints');
  pointsEl.innerHTML = d.points.map(p => `
    <div style="display:flex;gap:0.8rem;align-items:flex-start;padding:0.7rem 1rem;background:rgba(255,255,255,0.02);border:1px solid var(--border);">
      <span style="color:${accentColor};font-size:0.8rem;margin-top:0.15rem;flex-shrink:0;">→</span>
      <span style="font-size:0.85rem;color:var(--white);line-height:1.6;">${p}</span>
    </div>`).join('');

  // CTA
  document.getElementById('detailCta').innerHTML = `
    <button onclick="${d.ctaFn}" style="background:${accentColor};color:var(--navy);border:none;padding:0.8rem 1.8rem;font-size:0.85rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;">${d.cta} →</button>
    <button onclick="closeDetail()" style="background:transparent;border:1px solid var(--border);color:#D4DFF0;padding:0.8rem 1.5rem;font-size:0.85rem;cursor:pointer;">Close</button>`;

  const modal = document.getElementById('detailModal');
  modal.style.display = 'flex';
  modal.querySelector('.detail-box').scrollTop = 0;
}

function closeDetail() {
  document.getElementById('detailModal').style.display = 'none';
}
function closeDetailIfOutside(e) {
  if (e.target === document.getElementById('detailModal')) closeDetail();
}

/* --- chunk --- */

function openContact() {
  document.getElementById('contactOverlay').style.display = 'block';
  document.getElementById('contactOverlay').scrollTop = 0;
}
function closeContact() {
  document.getElementById('contactOverlay').style.display = 'none';
}
function submitContact() {
  const name = document.getElementById('c_name').value.trim();
  const email = document.getElementById('c_email').value.trim();
  const msg = document.getElementById('c_message').value.trim();
  if (!name || !email || !msg) {
    document.getElementById('contactError').style.display = 'block';
    return;
  }
  document.getElementById('contactError').style.display = 'none';
  // In production: send to backend
  document.querySelector('#contactOverlay .grid, #contactOverlay [style*="grid"]');
  const body = document.querySelector('#contactOverlay > div');
  body.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:400px;text-align:center;gap:1.5rem;">
      <div style="font-size:4rem;">✅</div>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:2rem;">Message Sent!</h3>
      <p style="font-size:0.9rem;color:#D4DFF0;max-width:400px;line-height:1.8;">Thank you, <strong style="color:var(--white)">${name}</strong>. We have received your message and will respond to <strong style="color:var(--white)">${email}</strong> within 24–48 business hours.</p>
      <button onclick="closeContact()" style="background:var(--gold);color:var(--navy);border:none;padding:0.9rem 2.5rem;font-weight:700;cursor:pointer;margin-top:1rem;">Back to GITA →</button>
    </div>`;
}

/* --- chunk --- */

function switchTab(entity, tab) {
    const card = document.querySelector('.card-' + entity);
    card.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    card.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    const order = ['vision', 'mission', 'philosophy'];
    card.querySelectorAll('.tab-btn')[order.indexOf(tab)].classList.add('active');
    document.getElementById(entity + '-' + tab).classList.add('active');
  }

/* --- chunk --- */

function openVisionMission() {
  document.getElementById('vmOverlay').style.display = 'block';
  document.getElementById('vmOverlay').scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeVisionMission() {
  document.getElementById('vmOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}


function openWhyGita() {
  document.getElementById('whyGitaOverlay').style.display = 'block';
  document.getElementById('whyGitaOverlay').scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeWhyGita() {
  document.getElementById('whyGitaOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}
function toggleWgChapter(num) {
  const detail = document.getElementById('wg-detail-' + num);
  const arrow  = document.getElementById('wg-arrow-' + num);
  if (!detail) return;
  const wasOpen = detail.classList.contains('open');
  for (let i = 1; i <= 6; i++) {
    const d = document.getElementById('wg-detail-' + i);
    const a = document.getElementById('wg-arrow-' + i);
    if (d) d.classList.remove('open');
    if (a) a.classList.remove('open');
  }
  if (!wasOpen) {
    detail.classList.add('open');
    if (arrow) arrow.classList.add('open');
  }
}

/* --- chunk --- */

// ===== MEGA MENU =====
let megaOpen = null;

function openMega(type) {
  const panel = document.getElementById('mega-panel');
  const audit = document.getElementById('mega-audit');
  const academy = document.getElementById('mega-academy');
  const backdrop = document.getElementById('mega-backdrop');

  audit.style.display = 'none';
  academy.style.display = 'none';

  if (megaOpen === type) {
    closeMega(); return;
  }

  if (type === 'audit') audit.style.display = 'grid';
  if (type === 'academy') academy.style.display = 'grid';

  panel.classList.add('active');
  backdrop.style.display = 'block';
  megaOpen = type;

  // Highlight active trigger
  document.querySelectorAll('.mega-trigger').forEach(t => t.classList.remove('mega-active'));
  const trigger = type === 'audit'
    ? document.querySelector('#mega-audit-trigger .mega-trigger')
    : document.querySelector('#mega-academy-trigger .mega-trigger');
  if (trigger) trigger.classList.add('mega-active');
}



function openTPOOverlay(id) {
  const el = document.getElementById('tpo-overlay-' + id);
  if (!el) return;
  const backdrop = document.getElementById('auditOverlay');
  if (backdrop) backdrop.style.display = 'block';
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeTPOOverlay(id) {
  const el = document.getElementById('tpo-overlay-' + id);
  if (el) el.style.display = 'none';
  const backdrop = document.getElementById('auditOverlay');
  if (backdrop) backdrop.style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function backToAuditMenu(id) {
  // Close this overlay
  var el = document.getElementById('auo-overlay-' + id);
  if (el) el.style.display = 'none';
  // Hide backdrop
  var bd = document.getElementById('auditOverlay');
  if (bd) bd.style.display = 'none';
  // Force reset body
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
  // Open mega nav
  openMega('audit');
}

function closeMega() {
  document.getElementById('mega-panel').classList.remove('active');
  document.getElementById('mega-backdrop').style.display = 'none';
  document.querySelectorAll('.mega-trigger').forEach(t => t.classList.remove('mega-active'));
  megaOpen = null;
}

// Attach triggers
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('#mega-audit-trigger .mega-trigger')
    .addEventListener('click', (e) => { e.preventDefault(); openMega('audit'); });
  document.querySelector('#mega-academy-trigger .mega-trigger')
    .addEventListener('click', (e) => { e.preventDefault(); openMega('academy'); });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const wgov = document.getElementById('wg-ch-overlay');
    if (wgov && wgov.style.display !== 'none') { closeWgChapter(); return; }
    closeMega();
  }
});

  // Close when scrolling
  window.addEventListener('scroll', () => { if(megaOpen) closeMega(); }, { passive: true });
});

/* --- chunk --- */

const ACADEMY_TOPICS = {

  1: {
    en: "The Power of Why, How & What",
    hi: "क्यों, कैसे और क्या की शक्ति",
    icon: "🎯",
    module_color: "#4A90E2",
    hook: "Most people spend their entire lives answering 'What' and 'How' — and never once ask 'Why.' That is not a career problem. That is an identity problem.",
    hook_hi: "ज़्यादातर लोग पूरी ज़िंदगी 'क्या' और 'कैसे' में बिता देते हैं — 'क्यों' कभी नहीं पूछते। यह career की problem नहीं है। यह identity की problem है।",
    pain: "You have a job title, a salary, perhaps a team. But on Sunday night, something feels hollow. You are executing perfectly — but you do not know what you are executing for. The work is not the problem. The absence of meaning is.",
    pain_hi: "आपके पास designation है, salary है, शायद team भी है। लेकिन Sunday रात को कुछ खाली-खाली लगता है। आप perfectly execute कर रहे हैं — लेकिन जानते नहीं किसके लिए। काम problem नहीं है। Meaning की absence problem है।",
    insight: "Simon Sinek discovered the 'Golden Circle' — but GITA takes it further. Why is not your purpose statement. Why is the lens through which every decision either has weight or does not. Without a clear Why, your How becomes tactics. Your What becomes tasks. You become efficient at the wrong things.",
    insight_hi: "Simon Sinek ने Golden Circle discover किया — लेकिन GITA इससे आगे जाती है। Why आपका purpose statement नहीं है। Why वो lens है जिससे हर decision या तो meaningful है या नहीं। Clear Why के बिना आपका How tactics बन जाता है। आपका What tasks बन जाता है। आप wrong things में efficient हो जाते हैं।",
    tool_name: "The Why Excavation",
    tool_desc: "Ask 'Why does this matter to me?' — then ask it again on the answer. Five levels deep. Most people stop at level 2 because level 3 is uncomfortable. Level 5 is where your actual operating system lives.",
    tool_desc_hi: "पूछो 'यह मेरे लिए क्यों matter करता है?' — फिर उस answer पर फिर पूछो। पाँच levels गहरे। ज़्यादातर लोग level 2 पर रुक जाते हैं क्योंकि level 3 uncomfortable है। Level 5 पर आपका असली operating system है।",
    example: "A 38-year-old marketing director came to GITA having just turned down a 40% salary hike. Her colleagues thought she had lost her mind. After the Why Excavation: Level 1 — I want meaningful work. Level 2 — I want to see impact. Level 3 — I want to build something lasting. Level 4 — I am afraid of disappearing. Level 5 — My father worked 40 years and nobody remembered him. She was not making a career decision. She was resolving a 30-year-old fear.",
    example_hi: "एक 38-year-old marketing director GITA में आई जिसने अभी 40% salary hike reject की थी। Colleagues को लगा पागल हो गई। Why Excavation के बाद: Level 1 — meaningful काम चाहिए। Level 5 — मेरे पिता ने 40 साल काम किया और किसी को याद नहीं। वो career decision नहीं ले रही थी। 30 साल पुराना डर resolve कर रही थी।",
    gita_insight: "The quality of your life is determined not by what you achieve, but by the Why behind what you choose to pursue. A wrong Why makes every success feel like failure.",
    gita_insight_hi: "आपकी life की quality इससे तय नहीं होती कि आप क्या achieve करते हैं — बल्कि इससे कि आप जो pursue करते हैं उसके पीछे Why क्या है। एक गलत Why हर success को failure जैसा feel कराता है।",
    connects_to: [2, 5, 13]
  },

  2: {
    en: "Education is Transformation, Not Just Information",
    hi: "शिक्षा परिवर्तन का नाम है, केवल जानकारी का नहीं",
    icon: "🔄",
    module_color: "#4A90E2",
    hook: "You have read hundreds of books, attended dozens of seminars, consumed thousands of hours of content. Now honestly ask: how much have you actually changed?",
    hook_hi: "आपने सैकड़ों किताबें पढ़ी हैं, दर्जनों seminars attend किए हैं, हज़ारों घंटे content consume किया है। अब honestly पूछो: आप actually कितना बदले हैं?",
    pain: "Information addiction is the most socially acceptable form of avoiding transformation. Every course, every podcast, every book — consuming feels like progress. But information without integration is just intellectual entertainment. You know more. You are not more.",
    pain_hi: "Information addiction transformation avoid करने का सबसे socially acceptable तरीका है। हर course, हर podcast, हर book — consume करना progress जैसा feel होता है। लेकिन integration के बिना information सिर्फ intellectual entertainment है। आप ज़्यादा जानते हैं। आप ज़्यादा नहीं हैं।",
    insight: "The gap between knowing and being is the most expensive real estate in human development. Transformation requires three things information alone cannot provide: friction, reflection, and a witness. GITA is designed around all three — not as a course, but as a forge.",
    insight_hi: "Knowing और being के बीच का gap human development की सबसे expensive real estate है। Transformation के लिए तीन चीज़ें चाहिए जो information अकेले नहीं दे सकती: friction, reflection, और एक witness। GITA इन तीनों के around design की गई है — एक course की तरह नहीं, एक forge की तरह।",
    tool_name: "The Integration Triangle",
    tool_desc: "For every concept you encounter: (1) Identify where it already exists in your life unrecognised. (2) Find where you actively resist it. (3) Design one situation this week where you will test it under real pressure. Without all three, you have only added to your information library.",
    tool_desc_hi: "हर concept के लिए जो आप encounter करें: (1) पहचानो यह आपकी life में already कहाँ exist करता है unrecognised। (2) Find करो आप इसे actively कहाँ resist करते हैं। (3) इस week एक situation design करो जहाँ आप इसे real pressure में test करेंगे। तीनों के बिना आपने सिर्फ information library में add किया है।",
    example: "A senior IAS officer attended GITA after 22 years of service. He had read every book on leadership. He knew the theory cold. The Integration Triangle revealed he resisted vulnerability in public settings — which explained why his team respected but did not trust him. One conversation changed three years of team dynamics.",
    example_hi: "एक senior IAS officer 22 साल की service के बाद GITA में आए। उन्होंने leadership पर हर किताब पढ़ी थी। Theory crystal clear थी। Integration Triangle ने reveal किया कि वो public settings में vulnerability को actively resist करते थे — जिससे explain हुआ कि team उन्हें respect करती थी लेकिन trust नहीं करती। एक conversation ने तीन साल की team dynamics बदल दी।",
    gita_insight: "Information tells you what is possible. Transformation shows you what you have been avoiding. The distance between them is always discomfort — never complexity.",
    gita_insight_hi: "Information बताती है कि क्या possible है। Transformation दिखाती है कि आप क्या avoid कर रहे थे। उनके बीच की दूरी हमेशा discomfort है — complexity नहीं।",
    connects_to: [1, 3, 9]
  },

  3: {
    en: "Listen & Read Slowly & Actively to Grow Fast",
    hi: "तेज़ी से बढ़ने का रहस्य — धीरे और सक्रिय रूप से सुनना-पढ़ना",
    icon: "👂",
    module_color: "#4A90E2",
    hook: "The fastest readers in any room are usually the least transformed by what they read. Speed is the enemy of depth — and depth is the only thing that changes you.",
    hook_hi: "किसी भी room में सबसे fast पढ़ने वाले usually वो होते हैं जो सबसे कम transform होते हैं। Speed depth की दुश्मन है — और depth ही एकमात्र चीज़ है जो आपको change करती है।",
    pain: "In a world optimised for consumption speed — 1.5x podcasts, 8-minute book summaries, TED talks instead of books — we have optimised ourselves out of the ability to sit with an idea long enough for it to challenge us. You are faster. You are shallower.",
    pain_hi: "एक ऐसी दुनिया में जो consumption speed के लिए optimize है — 1.5x podcasts, 8-minute book summaries, books की जगह TED talks — हमने खुद को उस ability से optimize out कर लिया है कि किसी idea के साथ इतना देर बैठें कि वो हमें challenge करे। आप faster हैं। आप shallow हैं।",
    insight: "Active listening is not paying attention. It is the practice of holding what you hear against what you believe — and being willing to let the belief lose. Most people listen to confirm. GITA trains you to listen to be changed.",
    insight_hi: "Active listening ध्यान देना नहीं है। यह वो practice है जिसमें आप जो सुनते हैं उसे उसके खिलाफ hold करते हैं जो आप believe करते हैं — और willing होते हैं कि belief हारे। ज़्यादातर लोग confirm करने के लिए सुनते हैं। GITA आपको change होने के लिए सुनना सिखाती है।",
    tool_name: "The Slow Read Protocol",
    tool_desc: "Read one paragraph. Stop. Ask three questions: What is this actually saying? What am I resisting in this? What would I have to give up if this is true? Only then continue. A book read this way in 30 days will change more than 50 books consumed in a year.",
    tool_desc_hi: "एक paragraph पढ़ो। रुको। तीन सवाल पूछो: यह actually क्या कह रहा है? मैं इसमें क्या resist कर रहा हूँ? अगर यह true है तो मुझे क्या छोड़ना होगा? तभी आगे बढ़ो। इस तरह 30 दिन में पढ़ी एक किताब एक साल में consume की 50 किताबों से ज़्यादा बदलेगी।",
    example: "A startup founder read 60 books last year. She could summarise each one in 90 seconds. In GITA, she applied the Slow Read Protocol to a single chapter of one book she had already read. She discovered she had missed the entire point — because her speed had filtered out everything that challenged her existing framework. That one chapter rebuilt her fundraising strategy.",
    example_hi: "एक startup founder ने last year 60 किताबें पढ़ीं। हर एक को 90 seconds में summarise कर सकती थी। GITA में उसने एक किताब के — जो पहले पढ़ चुकी थी — एक chapter पर Slow Read Protocol apply किया। उसे पता चला उसने पूरा point miss किया था — क्योंकि उसकी speed ने हर उस चीज़ को filter out कर दिया था जो उसके existing framework को challenge करती। उस एक chapter ने उसकी fundraising strategy rebuild कर दी।",
    gita_insight: "You do not need more information. You need fewer ideas held more deeply. One truth fully absorbed is worth more than a thousand truths merely noted.",
    gita_insight_hi: "आपको ज़्यादा information नहीं चाहिए। आपको कम ideas चाहिए जो ज़्यादा deeply held हों। एक truth जो fully absorb हो वो हज़ार noted truths से ज़्यादा worth रखती है।",
    connects_to: [2, 6, 7]
  },

  4: {
    en: "Communication & Its Power",
    hi: "संचार और उसकी शक्ति",
    icon: "🗣",
    module_color: "#4A90E2",
    hook: "Every relationship you have lost, every opportunity that passed you by, every promotion you did not get — at its core, it was a communication failure. Not a capability failure.",
    hook_hi: "आपका हर relationship जो lost हुआ, हर opportunity जो pass हो गई, हर promotion जो नहीं मिला — इसके core में एक communication failure था। Capability failure नहीं।",
    pain: "We confuse talking with communicating. Talking is transmitting words. Communicating is creating a shared reality in another person's mind. Most professionals are excellent talkers — and poor communicators. The gap costs them negotiations, relationships, and influence they never realise they lost.",
    pain_hi: "हम talking को communicating समझ लेते हैं। Talking शब्द transmit करना है। Communicating किसी दूसरे के mind में एक shared reality create करना है। ज़्यादातर professionals excellent talkers हैं — और poor communicators। यह gap उन्हें negotiations, relationships और influence cost करता है जो उन्हें realize भी नहीं होता।",
    insight: "The most powerful communicators in history were not the most articulate. They were the most precise about what they needed the listener to feel. Communication is not about clarity of expression — it is about accuracy of impact. GITA teaches you to engineer the gap between your words and their effect.",
    insight_hi: "History के सबसे powerful communicators सबसे articulate नहीं थे। वो इस बारे में सबसे precise थे कि वो listener को क्या feel कराना चाहते हैं। Communication expression की clarity के बारे में नहीं है — यह impact की accuracy के बारे में है। GITA आपको आपके words और उनके effect के बीच के gap को engineer करना सिखाती है।",
    tool_name: "The Impact Architecture",
    tool_desc: "Before any important communication, answer three questions: What do I want them to think? What do I want them to feel? What do I want them to do? Most people only answer the first. The third is where all outcomes live. Design your communication backward from the desired action.",
    tool_desc_hi: "किसी भी important communication से पहले तीन सवालों के जवाब दो: मैं उन्हें क्या सोचवाना चाहता हूँ? क्या feel कराना चाहता हूँ? क्या करवाना चाहता हूँ? ज़्यादातर लोग सिर्फ पहले का जवाब देते हैं। तीसरे में सारे outcomes रहते हैं। Desired action से backwards अपनी communication design करो।",
    example: "A venture-backed founder had pitched to 34 investors and received 34 rejections. His deck was flawless. His numbers were compelling. GITA's Impact Architecture revealed he was designing for Think — convincing investors his model was sound. He was not designing for Feel — making them afraid of missing this. Three pitches later, he closed his round.",
    example_hi: "एक venture-backed founder ने 34 investors को pitch किया था और 34 rejections मिली थीं। उसका deck flawless था। Numbers compelling थे। GITA की Impact Architecture ने reveal किया कि वो Think के लिए design कर रहा था — investors को convince करना कि model sound है। वो Feel के लिए design नहीं कर रहा था — उन्हें यह miss करने का डर दिलाना। तीन pitches बाद उसने round close किया।",
    gita_insight: "You are always communicating. The question is whether you are doing it deliberately or accidentally. Most people live with the consequences of accidental communication for decades.",
    gita_insight_hi: "आप हमेशा communicate कर रहे हैं। सवाल यह है कि deliberately कर रहे हैं या accidentally। ज़्यादातर लोग decades तक accidental communication के consequences के साथ जीते हैं।",
    connects_to: [1, 8, 17]
  },

  5: {
    en: "Decision — The Root of Every Success & Failure",
    hi: "निर्णय — हर सफलता और असफलता की जड़",
    icon: "⚖️",
    module_color: "#4A90E2",
    hook: "You make 35,000 decisions every day. How many of those were actually yours?",
    hook_hi: "आप हर दिन 35,000 decisions लेते हैं। उनमें से कितने actually आपके थे?",
    pain: "The most successful people you admire did not get there through better circumstances. They got there through a fundamentally different relationship with decisions — specifically, the decisions most people avoid, delay, or outsource. Your current life is the accumulated result of your decision-making quality. Not your talent. Not your connections. Your decisions.",
    pain_hi: "जिन successful लोगों को आप admire करते हैं वो बेहतर circumstances से नहीं पहुँचे। वो decisions के साथ fundamentally अलग relationship से पहुँचे — specifically, वो decisions जिन्हें ज़्यादातर लोग avoid, delay या outsource करते हैं। आपकी current life आपकी decision-making quality का accumulated result है। आपका talent नहीं। Connections नहीं। आपके decisions।",
    insight: "Every decision is made twice: once consciously, and once by the unconscious patterns running beneath the surface. The conscious decision is the story you tell yourself. The unconscious pattern is the actual driver. Until you audit your patterns, you are not making decisions — you are executing programming.",
    insight_hi: "हर decision दो बार लिया जाता है: एक बार consciously, और एक बार उन unconscious patterns द्वारा जो surface के नीचे चलते हैं। Conscious decision वो story है जो आप खुद को बताते हैं। Unconscious pattern actual driver है। जब तक आप अपने patterns audit नहीं करते, आप decisions नहीं ले रहे — आप programming execute कर रहे हैं।",
    tool_name: "The Decision Autopsy",
    tool_desc: "Take your three worst decisions of the last five years. For each one, go back to the moment of decision. What were you afraid of losing? What were you hoping to avoid? What pattern do all three share? That pattern is your real decision-making algorithm — and it is operating right now.",
    tool_desc_hi: "अपने last पाँच साल के तीन worst decisions लो। हर एक के लिए decision के moment पर वापस जाओ। आप क्या खोने से डरे थे? आप क्या avoid करने की hope रख रहे थे? तीनों में कौन सा pattern common है? वो pattern आपका असली decision-making algorithm है — और यह अभी operate कर रहा है।",
    example: "A 45-year-old entrepreneur had built and sold two businesses. His third was failing. The Decision Autopsy revealed a single pattern across all major decisions in business three: he consistently chose speed over depth when under investor pressure. Same pattern had appeared in his first marriage. Same pattern in his health. One pattern. Three domains. Decades of consequence.",
    example_hi: "एक 45-year-old entrepreneur ने दो businesses build और sell की थीं। तीसरी fail हो रही थी। Decision Autopsy ने business three के सभी major decisions में एक pattern reveal किया: वो consistently investor pressure में depth पर speed choose करता था। वही pattern उसकी first marriage में। वही pattern उसकी health में। एक pattern। तीन domains। Decades of consequence।",
    gita_insight: "Your life is not the result of what happened to you. It is the result of what you decided to do with what happened to you. And those decisions were made by a version of you that may no longer exist — unless you have never examined them.",
    gita_insight_hi: "आपकी life इसका result नहीं है कि आपके साथ क्या हुआ। यह इसका result है कि आपने decide किया कि आपके साथ जो हुआ उसके साथ क्या करेंगे। और वो decisions आपके उस version ने लिए थे जो शायद अब exist नहीं करता — unless आपने उन्हें कभी examine नहीं किया।",
    connects_to: [1, 7, 8]
  },

  6: {
    en: "How to Activate the CEO of Your Mind (Frontal Cortex)",
    hi: "दिमाग के CEO को सक्रिय कैसे करें — फ्रंटल कॉर्टेक्स",
    icon: "🧠",
    module_color: "#7B6CF6",
    hook: "Your brain has a CEO. It can override fear, impulse, and habit. Most people never learn to turn it on deliberately. They live on autopilot — and call it personality.",
    hook_hi: "आपके brain का एक CEO है। यह fear, impulse और habit को override कर सकता है। ज़्यादातर लोग इसे deliberately on करना कभी नहीं सीखते। वो autopilot पर जीते हैं — और उसे personality कहते हैं।",
    pain: "Every time you have reacted when you meant to respond — every email sent in anger, every opportunity missed because fear was louder than ambition, every negotiation lost because emotion hijacked strategy — your CEO was offline. The cost is not just those moments. It is the compounded cost of a lifetime of decisions made from the basement of your brain.",
    pain_hi: "हर बार जब आपने respond करने का intention था लेकिन react किया — हर email जो anger में send हुई, हर opportunity जो miss हुई क्योंकि fear ambition से louder था, हर negotiation जो lose हुई क्योंकि emotion ने strategy को hijack किया — आपका CEO offline था। Cost सिर्फ वो moments नहीं है। यह आपके brain के basement से लिए lifetime के decisions की compounded cost है।",
    insight: "The Frontal Cortex does not activate automatically under pressure — it deactivates. Stress, fear, and urgency literally shut down your highest cognitive function and hand control to the amygdala — which has one job: survive right now. GITA teaches you to build the neural habits that keep your CEO online exactly when everyone else's goes offline.",
    insight_hi: "Frontal Cortex pressure में automatically activate नहीं होता — यह deactivate होता है। Stress, fear और urgency literally आपकी highest cognitive function shut down कर देती है और control amygdala को दे देती है — जिसका एक ही काम है: अभी survive करो। GITA आपको वो neural habits build करना सिखाती है जो आपके CEO को exactly तब online रखती हैं जब बाकी सबका offline हो जाता है।",
    tool_name: "The CEO Activation Protocol",
    tool_desc: "Before any high-stakes situation: 4-7-8 breathing (activates prefrontal cortex within 90 seconds). Name the emotion precisely — not 'stressed' but 'afraid of being exposed as inadequate.' Precision naming reduces amygdala activation by 30%. Ask: 'What would I advise someone I respect to do here?' This forces prefrontal engagement.",
    tool_desc_hi: "किसी भी high-stakes situation से पहले: 4-7-8 breathing (90 seconds में prefrontal cortex activate करती है)। Emotion को precisely name करो — 'stressed' नहीं बल्कि 'inadequate expose होने का डर।' Precision naming amygdala activation को 30% reduce करती है। पूछो: 'मैं किसी ऐसे को जिसे respect करता हूँ यहाँ क्या advise करता?' यह prefrontal engagement force करता है।",
    example: "A high-performing surgeon was passed over for department head despite being the strongest clinical candidate. GITA revealed: in every committee meeting, his amygdala was running the show. He was technically brilliant and interpersonally defensive. Six months of CEO Activation Protocol. He was appointed department head. Not because he became smarter — but because his intelligence finally became accessible under pressure.",
    example_hi: "एक high-performing surgeon strongest clinical candidate होने के बावजूद department head के लिए pass over हो गए। GITA ने reveal किया: हर committee meeting में उनकी amygdala show run कर रही थी। वो technically brilliant और interpersonally defensive थे। Six months of CEO Activation Protocol। Department head appointed हुए। इसलिए नहीं कि smarter हो गए — बल्कि इसलिए कि उनकी intelligence finally pressure में accessible हो गई।",
    gita_insight: "Intelligence is not what you have. It is what you can access when it matters most. The highest IQ in the room means nothing if fear is running the meeting.",
    gita_insight_hi: "Intelligence वो नहीं है जो आपके पास है। यह वो है जो आप तब access कर सकते हैं जब सबसे ज़्यादा matter करता है। Room में सबसे high IQ का कोई मतलब नहीं अगर fear meeting run कर रही है।",
    connects_to: [5, 7, 8]
  },

  7: {
    en: "The Power of Thoughts & Thinking Framework",
    hi: "विचारों की शक्ति और सोच का पूरा ढाँचा",
    icon: "💎",
    module_color: "#7B6CF6",
    hook: "You have approximately 60,000 thoughts today. You authored none of them consciously. They authored you.",
    hook_hi: "आज आपके approximately 60,000 thoughts आए। आपने उनमें से एक भी consciously author नहीं किया। उन्होंने आपको author किया।",
    pain: "Every limitation in your life has a thought that protects it. Every ceiling you cannot break through has a belief supporting it from below. The problem is not the ceiling. The problem is that you do not know which thoughts are load-bearing walls in the architecture of your limitations — and which are just furniture you could move.",
    pain_hi: "आपकी life की हर limitation का एक thought है जो उसे protect करता है। हर ceiling जिसे आप break नहीं कर पा रहे उसे नीचे से एक belief support कर रहा है। Problem ceiling नहीं है। Problem यह है कि आप नहीं जानते कि कौन से thoughts आपकी limitations की architecture में load-bearing walls हैं — और कौन से सिर्फ furniture है जिसे आप move कर सकते थे।",
    insight: "The Thinking Framework in GITA — 3 Dimensions, 5 Consciousness Levels, 7 Levels of Thinking, 13 Types, 8 Audit Parameters — is not a taxonomy. It is a diagnostic. For the first time, you can see your thinking from the outside. You can locate yourself in the map. And what can be located can be moved.",
    insight_hi: "GITA का Thinking Framework — 3 Dimensions, 5 Consciousness Levels, 7 Levels of Thinking, 13 Types, 8 Audit Parameters — एक taxonomy नहीं है। यह एक diagnostic है। पहली बार आप अपनी thinking को outside से देख सकते हैं। Map में खुद को locate कर सकते हैं। और जो locate हो सकता है वो move हो सकता है।",
    tool_name: "The Thinking Audit",
    tool_desc: "Rate yourself on 8 parameters: Clarity, Bias Check, Depth, Logic, Creativity, Completeness, Flexibility, Actionability. But the audit is only the beginning. The insight is in the gap between your self-rating and how your three closest colleagues would rate you. That gap is your blind spot — and blind spots run your life.",
    tool_desc_hi: "8 parameters पर खुद को rate करो: Clarity, Bias Check, Depth, Logic, Creativity, Completeness, Flexibility, Actionability। लेकिन audit सिर्फ beginning है। Insight उस gap में है जो आपकी self-rating और आपके तीन closest colleagues की rating के बीच है। वो gap आपका blind spot है — और blind spots आपकी life run करते हैं।",
    example: "A policy consultant with two decades of government experience took the Thinking Audit and rated himself 8/10 on Flexibility. His three colleagues rated him 3/10. The gap was not arrogance — it was a precise diagnosis: he had confused knowing multiple options with being willing to abandon his preferred one. That single insight changed how he ran consultations — and his client retention doubled.",
    example_hi: "दो decades के government experience वाले एक policy consultant ने Thinking Audit लिया और खुद को Flexibility में 8/10 rate किया। तीन colleagues ने 3/10 rate किया। Gap arrogance नहीं था — एक precise diagnosis था: उसने multiple options जानने को अपना preferred option abandon करने की willingness से confuse कर लिया था। वो single insight बदल गई उसके consultations run करने का तरीका — और client retention double हो गई।",
    gita_insight: "You cannot think your way out of a problem using the same quality of thinking that created it. The Thinking Framework does not give you better answers. It gives you the ability to ask questions from a level of consciousness where the problem does not exist.",
    gita_insight_hi: "आप उसी quality की thinking से problem से बाहर नहीं सोच सकते जिसने उसे create किया। Thinking Framework आपको better answers नहीं देता। यह आपको उस level की consciousness से questions पूछने की ability देता है जहाँ problem exist ही नहीं करती।",
    connects_to: [5, 6, 8]
  },

  8: {
    en: "Emotional Intelligence & Decision-Making Process",
    hi: "भावनात्मक बुद्धिमत्ता और निर्णय लेने की प्रक्रिया",
    icon: "❤️",
    module_color: "#7B6CF6",
    hook: "The most expensive decisions in your life were not made by your rational mind. They were made by an emotional state you mistook for clarity.",
    hook_hi: "आपकी life के सबसे expensive decisions आपके rational mind ने नहीं लिए। उन्हें एक emotional state ने लिया जिसे आपने clarity समझ लिया।",
    pain: "EQ is not sensitivity. It is not being nice. It is the ability to use emotional data as information — as precisely as a surgeon uses an X-ray. Leaders who lack this do not make poor decisions because they are not smart enough. They make poor decisions because they are receiving corrupted data from their own emotional system and calling it insight.",
    pain_hi: "EQ sensitivity नहीं है। Nice होना नहीं है। यह emotional data को information की तरह use करने की ability है — उतनी precisely जितनी एक surgeon X-ray use करता है। इसकी कमी वाले leaders poor decisions इसलिए नहीं लेते क्योंकि smart नहीं हैं। Poor decisions इसलिए लेते हैं क्योंकि अपने ही emotional system से corrupted data receive कर रहे हैं और उसे insight कह रहे हैं।",
    insight: "Daniel Goleman's research showed EQ predicts career success twice as powerfully as IQ. But GITA's deeper insight is this: EQ is not a fixed trait — it is a set of trainable skills. Specifically: the 90-second rule (every emotion fully peaks and begins to dissolve within 90 seconds unless you re-trigger it), and the difference between being in an emotion and observing an emotion.",
    insight_hi: "Daniel Goleman की research ने दिखाया कि EQ career success को IQ से दो गुना powerfully predict करता है। लेकिन GITA की deeper insight यह है: EQ एक fixed trait नहीं है — यह trainable skills का set है। Specifically: 90-second rule (हर emotion 90 seconds में fully peak होकर dissolve होना शुरू होता है unless आप उसे re-trigger करें), और एक emotion में होने और उसे observe करने का difference।",
    tool_name: "The Emotional Data Protocol",
    tool_desc: "When in a strong emotional state before a decision: Name the emotion with maximum specificity (not 'angry' — 'feeling disrespected by someone I trusted'). Identify what the emotion is protecting. Ask what decision you would make if this emotion had already resolved. Then make that decision. You are using the emotion as data, not as driver.",
    tool_desc_hi: "Decision से पहले strong emotional state में होने पर: Maximum specificity के साथ emotion name करो ('angry' नहीं — 'किसी ऐसे व्यक्ति से disrespected feel कर रहा हूँ जिस पर trust किया था')। Identify करो emotion क्या protect कर रही है। पूछो कि अगर यह emotion already resolve हो गई होती तो आप क्या decision लेते। फिर वही decision लो। आप emotion को data की तरह use कर रहे हैं, driver की तरह नहीं।",
    example: "A managing partner at a law firm had a pattern of losing top associates every 18 months. Exit interviews consistently cited 'difficulty connecting with leadership.' She scored 160 IQ. Her EQ assessment showed she experienced all disagreement as personal threat — and responded with intellectual dominance. Six months of Emotional Data Protocol. Associate retention rate: from 40% to 85%. Not because she became warmer. Because she became more accurate.",
    example_hi: "एक law firm की managing partner की top associates खोने की pattern थी हर 18 months। Exit interviews consistently cite करते थे 'leadership से connect करने में difficulty।' उसका IQ 160 था। EQ assessment ने दिखाया कि वो हर disagreement को personal threat की तरह experience करती थी — और intellectual dominance से respond करती थी। Six months of Emotional Data Protocol। Associate retention rate: 40% से 85%। इसलिए नहीं कि warmer हो गई। इसलिए कि ज़्यादा accurate हो गई।",
    gita_insight: "Emotional intelligence is not managing your emotions. It is using them. An emotion is the most precise instrument you have for measuring what truly matters to you — if you know how to read it.",
    gita_insight_hi: "Emotional intelligence अपनी emotions manage करना नहीं है। उन्हें use करना है। एक emotion सबसे precise instrument है जो आपके पास है उसे measure करने के लिए जो actually आपको matter करता है — अगर आप उसे read करना जानते हैं।",
    connects_to: [5, 6, 7]
  },

  9: {
    en: "How to Break Comfort Zone — Good to Great",
    hi: "कम्फर्ट ज़ोन कैसे तोड़ें — अच्छे से महान बनने की यात्रा",
    icon: "🚀",
    module_color: "#7B6CF6",
    hook: "Your comfort zone is not where you feel safe. It is where you have decided your potential ends. That decision was made under circumstances that no longer exist.",
    hook_hi: "आपका comfort zone वो नहीं है जहाँ आप safe feel करते हैं। यह वो है जहाँ आपने decide किया है कि आपकी potential end होती है। वो decision उन circumstances में लिया गया था जो अब exist नहीं करते।",
    pain: "Good is the most dangerous place to be. Good means the pain of staying is less than the fear of leaving. Good means you have enough comfort to not risk, and enough dissatisfaction to not enjoy. Millions of people retire from positions they never truly occupied — always capable of more, never willing to pay the price of finding out.",
    pain_hi: "Good सबसे dangerous जगह है। Good का मतलब है रहने का दर्द जाने के डर से कम है। Good का मतलब है enough comfort कि risk न करो, और enough dissatisfaction कि enjoy भी न कर सको। Millions of people उन positions से retire होते हैं जो उन्होंने कभी truly occupy नहीं कीं — हमेशा ज़्यादा capable, कभी willingly नहीं करते उसकी price pay करना।",
    insight: "The comfort zone does not expand gradually. It expands in specific moments of voluntary discomfort. The neuroscience is precise: growth requires novelty, challenge, and a degree of stress — but only within a window. Too little: no growth. Too much: trauma. The Stretch Zone is a narrow corridor, and GITA teaches you to find it and live in it.",
    insight_hi: "Comfort zone gradually expand नहीं होता। यह voluntary discomfort के specific moments में expand होता है। Neuroscience precise है: growth के लिए novelty, challenge, और एक degree of stress चाहिए — लेकिन सिर्फ एक window के अंदर। Too little: no growth। Too much: trauma। Stretch Zone एक narrow corridor है, और GITA आपको इसे find करना और इसमें रहना सिखाती है।",
    tool_name: "The Discomfort Ladder",
    tool_desc: "Identify the one thing in your professional life you have been avoiding for more than six months. That avoidance is not protecting you — it is costing you. Build a ladder: 10 progressively more uncomfortable actions toward that thing. Start with step 2 — not step 1 (too easy) and not step 10 (too threatening). Step 2, completed, rewires your nervous system's definition of 'safe.'",
    tool_desc_hi: "Identify करो वो एक चीज़ जो आप अपनी professional life में six months से ज़्यादा से avoid कर रहे हैं। वो avoidance आपको protect नहीं कर रहा — यह आपको cost कर रहा है। एक ladder बनाओ: उस चीज़ की तरफ 10 progressively ज़्यादा uncomfortable actions। Step 2 से शुरू करो — Step 1 नहीं (too easy) और Step 10 नहीं (too threatening)। Step 2, completed, आपके nervous system की 'safe' की definition rewire कर देता है।",
    example: "A CFO at a mid-size company had avoided public speaking for 11 years. He managed it through delegation and technical authority. His Discomfort Ladder step 2: speak for 3 minutes at an internal town hall — on a topic he knew cold. He did it. His nervous system updated. Twelve months later he was keynoting an industry conference. Not because he became less afraid. Because he learned that his fear was 11 years out of date.",
    example_hi: "एक mid-size company के CFO ने 11 साल तक public speaking avoid की थी। उन्होंने delegation और technical authority से manage किया। उनकी Discomfort Ladder step 2: एक internal town hall में 3 minutes बोलना — एक topic पर जो उन्हें cold आता था। उन्होंने किया। Nervous system updated। Twelve months बाद वो एक industry conference में keynote कर रहे थे। इसलिए नहीं कि कम डरे। इसलिए कि उन्होंने सीखा कि उनका डर 11 साल पुराना था।",
    gita_insight: "You are not afraid of failure. You are afraid of the specific version of yourself that would have to exist to attempt what you are avoiding. That version is not dangerous. It is simply unfamiliar.",
    gita_insight_hi: "आप failure से नहीं डरते। आप अपने उस specific version से डरते हैं जिसे exist करना होगा उसे attempt करने के लिए जो आप avoid कर रहे हैं। वो version dangerous नहीं है। बस unfamiliar है।",
    connects_to: [1, 2, 6]
  },

  10: {
    en: "The 80/20 Success Formula — The Lazy Billionaire Story",
    hi: "सफलता का 80/20 फार्मूला — Lazy Billionaire की कहानी",
    icon: "📊",
    module_color: "#50C878",
    hook: "The most productive people you know are not working harder than you. They have simply identified which 20% of their efforts produce 80% of their results — and eliminated everything else.",
    hook_hi: "आप जो सबसे ज़्यादा productive लोग जानते हैं वो आपसे ज़्यादा hard work नहीं कर रहे। उन्होंने simply identify किया है कि उनकी कौन सी 20% effort उनके 80% results produce करती है — और बाकी सब eliminate कर दिया।",
    pain: "Busyness is the camouflage of the directionless. The busiest people in any organisation are rarely its most impactful. They have confused activity with progress, motion with direction. The tragedy is not that they are not working hard. The tragedy is that hard work has become their substitute for the harder question: which work actually matters?",
    pain_hi: "Busyness directionless का camouflage है। किसी भी organisation के सबसे busy लोग rarely उसके most impactful होते हैं। उन्होंने activity को progress से, motion को direction से confuse कर लिया है। Tragedy यह नहीं कि hard work नहीं कर रहे। Tragedy यह है कि hard work उनके लिए harder question का substitute बन गया है: कौन सा काम actually matters?",
    insight: "Vilfredo Pareto discovered the 80/20 principle in 1906. A century later, most professionals apply it as a time management technique — which is the shallowest possible application. At its deepest, 80/20 is a lens for seeing that wealth, impact, relationships, learning, and even happiness are distributed with radical inequality — and that identifying and concentrating on the vital few is not laziness. It is the highest form of strategic intelligence.",
    insight_hi: "Vilfredo Pareto ने 1906 में 80/20 principle discover किया। एक century बाद, ज़्यादातर professionals इसे time management technique की तरह apply करते हैं — जो सबसे shallow possible application है। इसकी deepest level पर, 80/20 एक lens है यह देखने के लिए कि wealth, impact, relationships, learning और यहाँ तक कि happiness radical inequality के साथ distribute हैं — और vital few को identify करके उन पर concentrate करना laziness नहीं है। यह highest form of strategic intelligence है।",
    tool_name: "The 20% Audit",
    tool_desc: "List every activity you do in a typical week. For each, ask: if this produced 10x more results, would it change my life? If yes — that is a 20% activity. If the answer is 'it would make things easier' — that is an 80% activity. Ruthlessly protect the first category. Systematically eliminate or delegate the second. Most people spend 80% of their energy maintaining the 80%.",
    tool_desc_hi: "एक typical week में आप जो भी करते हैं वो सब list करो। हर activity के लिए पूछो: अगर इसने 10x ज़्यादा results produce किए, तो क्या यह मेरी life बदल देगा? अगर हाँ — वो 20% activity है। अगर जवाब है 'इससे चीज़ें easier होंगी' — वो 80% activity है। First category को ruthlessly protect करो। Second को systematically eliminate या delegate करो। ज़्यादातर लोग अपनी 80% energy 80% maintain करने में लगाते हैं।",
    example: "A management consultant running a boutique firm was working 70-hour weeks and generating ₹2.4 crore annually. The 20% Audit revealed: 3 clients generated 76% of revenue, required 30% of her time, and gave her the highest satisfaction. The remaining 9 clients generated 24% of revenue, required 70% of her time, and caused 90% of her stress. She gave 6 clients notice. Her revenue dropped 18%. Her profit rose 34%. Her working hours halved.",
    example_hi: "एक boutique firm चलाने वाली management consultant 70-hour weeks काम कर रही थी और annually ₹2.4 crore generate कर रही थी। 20% Audit ने reveal किया: 3 clients 76% revenue generate करते थे, 30% time require करते थे, और highest satisfaction देते थे। बाकी 9 clients 24% revenue generate करते थे, 70% time require करते थे, और 90% stress cause करते थे। उसने 6 clients को notice दिया। Revenue 18% drop हुई। Profit 34% बढ़ी। Working hours half हो गए।",
    gita_insight: "Lazy is not the opposite of productive. Unfocused is. The truly lazy person does nothing. The truly productive person does only what matters. Most people spend their lives somewhere in between — busy with the wrong things.",
    gita_insight_hi: "Lazy productive का opposite नहीं है। Unfocused है। True lazy person कुछ नहीं करता। True productive person सिर्फ वो करता है जो matter करता है। ज़्यादातर लोग अपनी life के बीच में कहीं बिताते हैं — wrong things में busy।",
    connects_to: [11, 14, 16]
  },

  11: {
    en: "Who Not How — Earn Smartly & Quickly",
    hi: '"कैसे नहीं, किससे" — समझदारी और तेजी से कमाई करें',
    icon: "🤝",
    module_color: "#50C878",
    hook: "Every time you ask 'How do I do this?' you are making a decision to trade your most scarce resource — time — for a skill you could have accessed in someone else.",
    hook_hi: "हर बार जब आप पूछते हैं 'यह कैसे करूँ?' आप अपना सबसे scarce resource — time — किसी ऐसी skill के लिए trade करने का decision ले रहे हैं जो आप किसी और में access कर सकते थे।",
    pain: "The self-made myth is one of the most expensive beliefs in professional life. High achievers who struggle to scale have one pattern in common: they are the bottleneck. Every critical task runs through them. Not because they must — but because asking for help feels like admitting inadequacy. This belief does not protect your standards. It caps your ceiling.",
    pain_hi: "Self-made myth professional life की सबसे expensive beliefs में से एक है। Scale करने में struggle करने वाले high achievers में एक pattern common है: वो bottleneck हैं। हर critical task उनके through चलता है। इसलिए नहीं कि ज़रूरी है — बल्कि इसलिए कि help माँगना inadequacy admit करने जैसा feel होता है। यह belief आपके standards protect नहीं करती। यह आपकी ceiling cap करती है।",
    insight: "Dan Sullivan's principle 'Who Not How' reframes the fundamental question of achievement. But the deeper truth is this: your network is not your support system. It is your leverage system. The question is not 'who can help me?' — it is 'who has already solved this problem, and what do I offer that makes it worth their time to help me solve it?'",
    insight_hi: "Dan Sullivan का principle 'Who Not How' achievement के fundamental question को reframe करता है। लेकिन deeper truth यह है: आपका network आपका support system नहीं है। यह आपका leverage system है। Question यह नहीं है 'कौन मेरी help कर सकता है?' — यह है 'इस problem को पहले से किसने solve किया है, और मैं क्या offer करता हूँ जो उनके time को worth करे मुझे solve करने में help करने के लिए?'",
    tool_name: "The Leverage Map",
    tool_desc: "List your top 5 current goals. For each, identify: who has already achieved this exact outcome? What do you have — skills, access, insights, connections — that they would value? Design a specific exchange. This is not networking. This is strategic value exchange — and it is the fastest path to any outcome.",
    tool_desc_hi: "अपने top 5 current goals list करो। हर एक के लिए identify करो: इस exact outcome को पहले से किसने achieve किया है? आपके पास क्या है — skills, access, insights, connections — जो उन्हें value करे? एक specific exchange design करो। यह networking नहीं है। यह strategic value exchange है — और किसी भी outcome का सबसे fast path है।",
    example: "A second-generation business owner wanted to enter the export market. His 'How' approach: spend 18 months learning export regulations, logistics, and international compliance. His 'Who' approach after GITA: identified a retired Export Director at a competitor who had exited on good terms. Offered him an equity stake in the export division. First container shipped in 4 months. The 18 months of learning was replaced by 18 years of someone else's experience.",
    example_hi: "एक second-generation business owner export market में enter करना चाहता था। उसका 'How' approach: 18 months export regulations, logistics और international compliance सीखने में spend करो। GITA के बाद उसका 'Who' approach: एक competitor के retired Export Director को identify किया जो good terms पर exit हुए थे। उन्हें export division में equity stake offer किया। पहला container 4 months में shipped। 18 months की learning 18 years के किसी और के experience से replace हो गई।",
    gita_insight: "Doing everything yourself is not mastery. It is the most expensive form of insecurity. The question that separates good from great is never 'Can I do this?' It is always 'Should I be the one doing this?'",
    gita_insight_hi: "सब खुद करना mastery नहीं है। यह insecurity का सबसे expensive form है। Good और great को अलग करने वाला question कभी नहीं है 'क्या मैं यह कर सकता हूँ?' यह हमेशा है 'क्या मैं वो person होना चाहिए जो यह करे?'",
    connects_to: [10, 12, 17]
  },

  12: {
    en: "Entrepreneurship & Startup Training",
    hi: "उद्यमिता और स्टार्टअप प्रशिक्षण",
    icon: "🏗️",
    module_color: "#50C878",
    hook: "90% of startups fail. The other 10% are not smarter, better funded, or luckier. They simply asked different questions before they started.",
    hook_hi: "90% startups fail होते हैं। बाकी 10% smarter, better funded, या luckier नहीं हैं। उन्होंने simply शुरू करने से पहले different questions पूछे।",
    pain: "The romanticisation of entrepreneurship has produced a generation of people who are excellent at starting — and poor at building. Starting requires courage. Building requires systems. Scaling requires you to dismantle your identity as the person who does the work and rebuild it as the person who builds the systems that do the work. Most founders never make that transition.",
    pain_hi: "Entrepreneurship के romanticisation ने एक ऐसी generation produce की है जो शुरू करने में excellent है — और build करने में poor। Starting के लिए courage चाहिए। Building के लिए systems। Scaling के लिए आपको अपनी identity को dismantle करना होगा काम करने वाले person से और rebuild करना होगा उन systems को build करने वाले person के रूप में जो काम करते हैं। ज़्यादातर founders वो transition कभी नहीं करते।",
    insight: "The most common reason startups fail is not lack of funding, market size, or product quality. It is founder psychology. Specifically: the inability to separate personal identity from business performance, the tendency to solve problems rather than build problem-solving systems, and the confusion between being busy and building momentum. GITA addresses the psychology before the strategy.",
    insight_hi: "Startups fail होने की सबसे common reason funding, market size, या product quality की कमी नहीं है। यह founder psychology है। Specifically: personal identity को business performance से अलग न कर पाना, systems build करने की बजाय problems solve करने की tendency, और busy होने और momentum build करने के बीच confusion। GITA strategy से पहले psychology address करती है।",
    tool_name: "The Founder's Mirror",
    tool_desc: "Three questions every founder must answer with radical honesty: (1) What problem am I solving that I am personally willing to work on for 10 years, even if it never makes money? (2) What do I uniquely know about this problem that others do not? (3) At what point in this business's growth will I become its biggest obstacle — and what will I do about it?",
    tool_desc_hi: "तीन questions जो हर founder को radical honesty के साथ answer करने चाहिए: (1) कौन सी problem solve कर रहा हूँ जिस पर मैं personally 10 साल काम करने के लिए willing हूँ, भले ही कभी पैसे न बनाए? (2) इस problem के बारे में मैं uniquely क्या जानता हूँ जो दूसरे नहीं जानते? (3) इस business की growth में किस point पर मैं इसकी biggest obstacle बनूँगा — और इसके बारे में क्या करूँगा?",
    example: "A first-generation founder raised ₹3.2 crore seed funding for a B2B SaaS product. At month 14, revenue had plateaued at ₹18 lakh monthly. The Founder's Mirror revealed: he was still writing code, handling support tickets, and attending every client call. He was the product and the company simultaneously. Six months after GITA: he hired a CTO, delegated support, and spent 80% of his time on partnerships and product vision. Revenue at month 24: ₹67 lakh monthly.",
    example_hi: "एक first-generation founder ने B2B SaaS product के लिए ₹3.2 crore seed funding raise की। Month 14 में revenue ₹18 lakh monthly पर plateau हो गई थी। Founder's Mirror ने reveal किया: वो अभी भी code लिख रहा था, support tickets handle कर रहा था, और हर client call attend कर रहा था। वो simultaneously product और company था। GITA के six months बाद: CTO hire किया, support delegate किया, और 80% time partnerships और product vision पर। Month 24 में revenue: ₹67 lakh monthly।",
    gita_insight: "Building a startup is the most demanding personal development programme that exists. The business is not the output. The business is the teacher. What it teaches you — if you are honest enough to learn it — is the exact shape of your psychological limitations.",
    gita_insight_hi: "Startup build करना सबसे demanding personal development programme है जो exist करता है। Business output नहीं है। Business teacher है। यह आपको जो सिखाता है — अगर आप इसे सीखने के लिए honest enough हैं — वो आपकी psychological limitations की exact shape है।",
    connects_to: [5, 11, 13]
  },

  13: {
    en: "The Relationship Between Thoughts and Money",
    hi: "विचारों और धन के बीच संबंध",
    icon: "💰",
    module_color: "#50C878",
    hook: "Your bank account is not a reflection of your hard work. It is a reflection of your unconscious relationship with money — which was installed in you before you were twelve years old.",
    hook_hi: "आपका bank account आपकी hard work का reflection नहीं है। यह money के साथ आपके unconscious relationship का reflection है — जो आपमें बारह साल की उम्र से पहले install हुआ था।",
    pain: "Financial intelligence is the most under-taught life skill. We educate people in mathematics, language, and history — but not in the psychology of wealth. The result: intelligent, hardworking people who systematically self-sabotage their financial growth through pricing too low, spending on visibility rather than leverage, avoiding investment out of fear dressed as prudence, and confusing income with wealth.",
    pain_hi: "Financial intelligence सबसे under-taught life skill है। हम लोगों को mathematics, language और history में educate करते हैं — लेकिन wealth की psychology में नहीं। Result: intelligent, hardworking लोग जो systematically अपनी financial growth को self-sabotage करते हैं — too low pricing के through, leverage की बजाय visibility पर spending के through, prudence के रूप में dressed fear से investment avoid करने के through, और income को wealth से confuse करने के through।",
    insight: "Money is a mirror. It reflects back your beliefs about your own worth, about what you deserve, about whether abundance is safe. Every financial pattern in your life — chronic undercharging, impulsive spending, inability to invest — is a belief running a behaviour. And the belief was formed when you were too young to examine it.",
    insight_hi: "Money एक mirror है। यह आपके अपनी worth के बारे में, deserve करने के बारे में, abundance safe है या नहीं के बारे में beliefs को reflect करता है। आपकी life का हर financial pattern — chronic undercharging, impulsive spending, invest करने की inability — एक belief है जो एक behaviour run कर रही है। और वो belief तब form हुई जब आप उसे examine करने के लिए too young थे।",
    tool_name: "The Wealth Belief Audit",
    tool_desc: "Complete these sentences without thinking: 'Money is...' / 'Rich people are...' / 'Wanting more money means I am...' / 'I would feel guilty if I earned...' The answers reveal your installed money operating system. Most people discover they are running software written by someone else's fear. You cannot build wealth while running someone else's poverty programming.",
    tool_desc_hi: "इन sentences को बिना सोचे complete करो: 'Money है...' / 'Rich लोग होते हैं...' / 'ज़्यादा money want करने का मतलब मैं...' / 'मुझे guilt feel होगा अगर मैंने कमाया...' जवाब आपका installed money operating system reveal करते हैं। ज़्यादातर लोग discover करते हैं कि वो किसी और के fear से लिखा software run कर रहे हैं। आप किसी और की poverty programming run करते हुए wealth build नहीं कर सकते।",
    example: "A senior consultant was charging ₹8,000 per day — in a market where her peers charged ₹25,000 to ₹40,000. Her work was superior. Her rates were a third of her value. The Wealth Belief Audit revealed: her father had called wealthy people 'dishonest' her entire childhood. Charging what she was worth felt, at an unconscious level, like becoming her father's enemy. Three months after identifying this belief: she raised her rates to ₹22,000. Not a single client left.",
    example_hi: "एक senior consultant ₹8,000 per day charge कर रही थी — एक ऐसे market में जहाँ उसके peers ₹25,000 से ₹40,000 charge करते थे। उसका काम superior था। Rates उसकी value का एक third थे। Wealth Belief Audit ने reveal किया: उसके पिता ने उसके पूरे childhood wealthy लोगों को 'dishonest' कहा था। जो वो worth थी वो charge करना unconscious level पर feel होता था जैसे पिता की enemy बन रही है। इस belief identify करने के तीन months बाद: rates ₹22,000 तक बढ़ाए। एक भी client नहीं गया।",
    gita_insight: "The most powerful financial decision you will ever make is not an investment choice. It is the decision to believe that you deserve to be paid what you are actually worth — and that this belief requires no justification.",
    gita_insight_hi: "आप जो सबसे powerful financial decision कभी लेंगे वो investment choice नहीं है। यह decision है कि आप believe करें कि आप deserve करते हैं वो पाना जो आप actually worth हैं — और यह belief को कोई justification नहीं चाहिए।",
    connects_to: [1, 5, 10]
  },

  14: {
    en: "How Investing Time Multiplies Your Money",
    hi: "समय का निवेश आपकी आय को कई गुना बढ़ा सकता है",
    icon: "⏱️",
    module_color: "#50C878",
    hook: "You cannot save time. You cannot find time. You can only choose what you invest it in. And the return on that investment is your life.",
    hook_hi: "आप time save नहीं कर सकते। Time find नहीं कर सकते। आप सिर्फ choose कर सकते हैं कि उसे किसमें invest करते हैं। और उस investment का return आपकी life है।",
    pain: "Time management is a lie. It implies that time can be managed — controlled, stored, stretched. It cannot. What can be managed is attention. And in an economy designed to steal attention — notifications, urgency theatre, the infinite scroll — most professionals are spending their most valuable cognitive hours on the lowest-return activities of their day.",
    pain_hi: "Time management एक lie है। इसका implication है कि time manage — control, store, stretch — किया जा सकता है। नहीं किया जा सकता। जो manage किया जा सकता है वो है attention। और एक ऐसी economy में जो attention steal करने के लिए designed है — notifications, urgency theatre, infinite scroll — ज़्यादातर professionals अपने सबसे valuable cognitive hours अपने day की lowest-return activities पर spend कर रहे हैं।",
    insight: "Warren Buffett reads 500 pages a day. Bill Gates takes two 'Think Weeks' annually. Both have one thing in common: they treat their cognitive prime time — the 90-120 minutes of peak mental performance available to every human each day — as non-negotiable investment time. Not for executing. For thinking. The return on thinking time compounds faster than any financial investment.",
    insight_hi: "Warren Buffett प्रतिदिन 500 pages पढ़ते हैं। Bill Gates annually दो 'Think Weeks' लेते हैं। दोनों में एक common है: वो अपने cognitive prime time को — हर human को प्रतिदिन available 90-120 minutes की peak mental performance — non-negotiable investment time treat करते हैं। Executing के लिए नहीं। Thinking के लिए। Thinking time का return किसी भी financial investment से faster compound करता है।",
    tool_name: "The Time Investment Portfolio",
    tool_desc: "Divide your waking hours into four categories: Deep Work (full cognitive engagement on your highest-value activity), Shallow Work (necessary but low cognitive demand), Maintenance (life administration), and Recovery. Most people have less than 90 minutes of genuine Deep Work daily — buried under 8 hours of the other three. Your goal: protect 3-4 hours of Deep Work before 12pm, every day, non-negotiably.",
    tool_desc_hi: "अपने waking hours को चार categories में divide करो: Deep Work (highest-value activity पर full cognitive engagement), Shallow Work (necessary लेकिन low cognitive demand), Maintenance (life administration), और Recovery। ज़्यादातर लोगों के पास daily 90 minutes से कम genuine Deep Work है — बाकी तीन के 8 hours के नीचे दबी हुई। आपका goal: हर दिन 12pm से पहले 3-4 hours Deep Work protect करो, non-negotiably।",
    example: "A creative director at an advertising agency was producing her best work between 10pm and 2am — because that was the only time nobody interrupted her. The Time Investment Portfolio revealed: her mornings were consumed by emails, 'alignment' calls, and administrative tasks. She negotiated a 'no meetings before noon' arrangement with her team. Within 8 weeks: she had produced more awarded campaigns than in the previous two years. She had not worked more hours. She had protected the right hours.",
    example_hi: "एक advertising agency की creative director अपना best work 10pm और 2am के बीच produce कर रही थी — क्योंकि वो एकमात्र time था जब कोई interrupt नहीं करता। Time Investment Portfolio ने reveal किया: उसकी mornings emails, 'alignment' calls और administrative tasks में consumed थीं। उसने team के साथ 'noon से पहले no meetings' arrangement negotiate किया। 8 weeks के अंदर: उसने पिछले दो साल से ज़्यादा awarded campaigns produce किए। उसने ज़्यादा hours काम नहीं किया। उसने सही hours protect किए।",
    gita_insight: "Every hour you spend doing something someone else could do is an hour you are not spending on the thing only you can do. That is not time management. That is the fundamental economics of a human life.",
    gita_insight_hi: "हर घंटा जो आप कुछ ऐसा करने में spend करते हैं जो कोई और कर सकता है, वो एक घंटा है जो आप उस चीज़ पर नहीं spend कर रहे जो सिर्फ आप कर सकते हैं। यह time management नहीं है। यह एक human life की fundamental economics है।",
    connects_to: [10, 11, 16]
  },

  15: {
    en: "Power of a Cult Brand & How to Build One",
    hi: "कल्ट ब्रांड की शक्ति और उसे कैसे बनाएं",
    icon: "🔥",
    module_color: "#FF7B54",
    hook: "Apple does not sell computers. Harley-Davidson does not sell motorcycles. They sell identities. The day you understand that distinction is the day your brand becomes impossible to compete with.",
    hook_hi: "Apple computers नहीं बेचता। Harley-Davidson motorcycles नहीं बेचता। वो identities बेचते हैं। जिस दिन आप यह distinction समझते हैं वो दिन है जब आपका brand impossible to compete with हो जाता है।",
    pain: "Most businesses compete on features, price, and quality — and are perpetually vulnerable to a competitor who matches any of these. A brand that competes on identity has no competitor, because identity is not replicable. The failure to understand this distinction is why most businesses are in a permanent race to the bottom — working harder, spending more on marketing, and becoming more forgettable.",
    pain_hi: "ज़्यादातर businesses features, price और quality पर compete करती हैं — और perpetually vulnerable हैं एक competitor के लिए जो इनमें से कोई भी match करे। एक brand जो identity पर compete करता है उसका कोई competitor नहीं है, क्योंकि identity replicable नहीं है। इस distinction को समझने की failure है इसलिए ज़्यादातर businesses permanent race to the bottom में हैं — harder working, marketing पर ज़्यादा spending, और ज़्यादा forgettable होते जा रहे हैं।",
    insight: "A cult brand is not built through marketing. It is built through consistency of belief — the relentless repetition of a specific worldview until the people who share that worldview find you and adopt you as their symbol. The question for any brand is not 'what do we sell?' but 'what do we believe, and who else believes it?' Your customers are not buying your product. They are joining your tribe.",
    insight_hi: "Cult brand marketing के through build नहीं होता। यह belief की consistency के through build होता है — एक specific worldview की relentless repetition तब तक जब तक उस worldview को share करने वाले लोग आपको find करें और आपको अपना symbol adopt करें। किसी भी brand का question नहीं है 'हम क्या बेचते हैं?' बल्कि 'हम क्या believe करते हैं, और कौन और believe करता है?' आपके customers आपका product नहीं खरीद रहे। वो आपकी tribe join कर रहे हैं।",
    tool_name: "The Brand Belief Statement",
    tool_desc: "Complete this sentence: 'We believe that [specific worldview], which means we will always [specific behaviour], even when it costs us [specific sacrifice].' The third part is critical — a belief without sacrifice is a marketing claim. The sacrifice is what makes it a belief. Apple believes design is intelligence made visible — which means they will remove ports even when customers complain.",
    tool_desc_hi: "इस sentence को complete करो: 'हम believe करते हैं कि [specific worldview], जिसका मतलब है हम हमेशा [specific behaviour] करेंगे, यहाँ तक कि जब इसके लिए [specific sacrifice] cost हो।' तीसरा part critical है — sacrifice के बिना belief एक marketing claim है। Sacrifice ही इसे belief बनाता है। Apple believe करता है कि design intelligence made visible है — जिसका मतलब है वो ports remove करेंगे भले ही customers complain करें।",
    example: "A homegrown chai brand in Rajasthan was competing with national players on price and could not win. After GITA's Brand Belief exercise: 'We believe that the chai break is the last sacred pause in a person's day — which means we will never automate our brewing process, even if it costs us margin.' They rebranded around this belief. Within 18 months, they had a 3-month waiting list for franchise applications. Same product. Different belief made visible.",
    example_hi: "Rajasthan में एक homegrown chai brand national players के साथ price पर compete कर रहा था और win नहीं कर सकता था। GITA के Brand Belief exercise के बाद: 'हम believe करते हैं कि chai break एक person के दिन में आखिरी sacred pause है — जिसका मतलब है हम कभी brewing process automate नहीं करेंगे, भले ही margin cost हो।' उन्होंने इस belief के around rebrand किया। 18 months के अंदर, franchise applications के लिए 3-month waiting list थी। Same product। Different belief made visible।",
    gita_insight: "The strongest brands do not attract everyone. They repel people who are not for them — which is what makes the people who are for them so fiercely loyal. Trying to appeal to everyone is the fastest way to matter to no one.",
    gita_insight_hi: "Strongest brands सबको attract नहीं करते। वो उन लोगों को repel करते हैं जो उनके लिए नहीं हैं — यही उन लोगों को इतना fiercely loyal बनाता है जो उनके लिए हैं। सबको appeal करने की कोशिश किसी के लिए matter न करने का fastest way है।",
    connects_to: [1, 4, 16]
  },

  16: {
    en: "A Universal Formula to Solve Every Problem",
    hi: "हर समस्या को हल करने का सार्वभौमिक फार्मूला",
    icon: "🔑",
    module_color: "#FF7B54",
    hook: "There is no problem that has not been solved by someone, somewhere, under worse conditions than yours. The formula is not about finding the answer. It is about asking the question that makes the answer visible.",
    hook_hi: "कोई problem नहीं है जो किसी ने, कहीं, आपसे बुरी conditions में solve नहीं की हो। Formula answer find करने के बारे में नहीं है। यह वो question पूछने के बारे में है जो answer को visible बनाता है।",
    pain: "Most people approach problems reactively — they try to solve what is in front of them. This works for simple problems. Complex problems have a different structure: the presented problem is almost never the actual problem. It is a symptom. Solving symptoms is expensive, temporary, and exhausting. It is why the same problems return — in different forms, in different domains, across decades.",
    pain_hi: "ज़्यादातर लोग problems को reactively approach करते हैं — वो जो सामने है उसे solve करने की कोशिश करते हैं। Simple problems के लिए यह काम करता है। Complex problems की different structure होती है: presented problem almost कभी actual problem नहीं होती। यह एक symptom है। Symptoms solve करना expensive, temporary और exhausting है। इसीलिए same problems return करती हैं — different forms में, different domains में, decades across।",
    insight: "The universal problem-solving framework has five levels: (1) What is the presented problem? (2) What is causing this problem? (3) What is causing the cause? (4) What belief or system is creating the conditions for this problem to recur? (5) What would need to be true about the world for this problem to not exist? Level 5 is where transformative solutions live. Nobody reaches it by accident.",
    insight_hi: "Universal problem-solving framework के पाँच levels हैं: (1) Presented problem क्या है? (2) इस problem का cause क्या है? (3) Cause का cause क्या है? (4) कौन सा belief या system इस problem के recur होने के conditions create कर रहा है? (5) World के बारे में क्या true होना चाहिए कि यह problem exist ही न करे? Level 5 transformative solutions का घर है। Nobody इसे accidentally reach करता।",
    tool_name: "The 5-Level Problem Deconstruction",
    tool_desc: "Write your most persistent problem at the top of a page. Apply 5 levels of 'What is actually causing this?' Do not move to the next level until you have exhausted the current one. At Level 5, ask: 'If I could redesign the system that creates this problem from scratch, what would I change?' The answer at Level 5 is almost never available at Level 1 — which is why most problems go unsolved.",
    tool_desc_hi: "एक page के top पर अपनी सबसे persistent problem लिखो। 'यह actually क्या cause कर रहा है?' के 5 levels apply करो। तब तक next level पर move मत करो जब तक current को exhaust न कर लो। Level 5 पर पूछो: 'अगर मैं इस problem को create करने वाले system को scratch से redesign कर सकूँ, तो मैं क्या बदलूँगा?' Level 5 का answer almost कभी Level 1 पर available नहीं होता — इसीलिए ज़्यादातर problems unsolved रहती हैं।",
    example: "A hospital group had been struggling with patient complaint rates for three years. Presented problem: poor staff behaviour. Level 2: inadequate training. Level 3: high staff turnover preventing training retention. Level 4: compensation below market rate. Level 5: the hospital's ownership structure created quarterly profit pressure that prevented investment in staff. Solving the Level 1 problem (more training) had cost ₹40 lakh over three years. Solving the Level 5 problem required one board decision. Complaints dropped 67% in six months.",
    example_hi: "एक hospital group तीन साल से patient complaint rates से struggle कर रहा था। Presented problem: poor staff behaviour। Level 2: inadequate training। Level 3: training retention prevent करने वाला high staff turnover। Level 4: market rate से below compensation। Level 5: hospital की ownership structure ने quarterly profit pressure create किया जो staff में investment prevent करता था। Level 1 problem solve करने (ज़्यादा training) पर तीन साल में ₹40 lakh cost हुए। Level 5 problem solve करने के लिए एक board decision चाहिए था। Six months में complaints 67% drop हुईं।",
    gita_insight: "Every persistent problem is a loyalty test — it keeps recurring until you are willing to examine the belief or system that is generating it. Problems do not have solutions. Problems have levels. And you can only access the solution at the level where the problem actually lives.",
    gita_insight_hi: "हर persistent problem एक loyalty test है — यह तब तक recur करती रहती है जब तक आप उस belief या system को examine करने के लिए willing नहीं हो जाते जो इसे generate कर रहा है। Problems के solutions नहीं होते। Problems के levels होते हैं। और आप solution तभी access कर सकते हैं जब उस level पर पहुँचते हैं जहाँ problem actually रहती है।",
    connects_to: [5, 7, 10]
  },

  17: {
    en: "Teams Rule — Herds Get Driven",
    hi: "टीमें राज करती हैं, झुंड केवल हांके जाते हैं",
    icon: "👑",
    module_color: "#FF6B9D",
    hook: "A team of 5 exceptional thinkers will consistently outperform a herd of 50 average ones. The difference is not headcount. It is shared consciousness.",
    hook_hi: "5 exceptional thinkers की team consistently 50 average लोगों के herd को outperform करेगी। Difference headcount नहीं है। यह shared consciousness है।",
    pain: "Most organisations have groups, not teams. A group is people working in the same direction. A team is people working from the same understanding. The difference is invisible until pressure arrives — and then it is the only thing visible. Groups fragment under pressure. Teams compound under pressure. Which one you have depends entirely on whether you have built shared thinking — not just shared goals.",
    pain_hi: "ज़्यादातर organisations के पास groups हैं, teams नहीं। Group वो है जो same direction में काम कर रही है। Team वो है जो same understanding से काम कर रही है। यह difference pressure arrive होने तक invisible है — और तब यह एकमात्र visible चीज़ है। Groups pressure में fragment होते हैं। Teams pressure में compound होते हैं। आपके पास कौन सा है यह entirely इस पर depend करता है कि आपने shared thinking build किया है — न कि सिर्फ shared goals।",
    insight: "Leadership is not about having the right answers. It is about building the environment where the right answers can emerge from the people closest to the work. The highest performing teams in the world — SEAL units, surgical teams, championship sports sides — share one characteristic: psychological safety combined with performance standards. Not one without the other. Both together. GITA teaches you to engineer this combination.",
    insight_hi: "Leadership सही answers होने के बारे में नहीं है। यह वो environment build करने के बारे में है जहाँ सही answers उन लोगों से emerge हो सकें जो काम के closest हैं। World की highest performing teams — SEAL units, surgical teams, championship sports sides — एक characteristic share करती हैं: psychological safety combined with performance standards। दोनों में से एक के बिना नहीं। दोनों साथ में। GITA आपको यह combination engineer करना सिखाती है।",
    tool_name: "The Team Consciousness Audit",
    tool_desc: "Ask your team three questions anonymously: (1) When you have a concern about the direction we are taking, how likely are you to voice it in a meeting? (2) When something goes wrong, does this team spend more energy on fixing it or explaining it? (3) Do you believe this team would perform better if you were not in it? The answers tell you whether you have a team or a herd — and what specifically to fix.",
    tool_desc_hi: "अपनी team से anonymously तीन questions पूछो: (1) जब आपको direction के बारे में concern होता है, meeting में आप उसे voice करने की कितनी likely हैं? (2) जब कुछ गलत होता है, तो क्या यह team उसे fix करने में ज़्यादा energy spend करती है या उसे explain करने में? (3) क्या आप believe करते हैं कि यह team better perform करेगी अगर आप इसमें नहीं होते? जवाब बताते हैं कि आपके पास team है या herd — और specifically क्या fix करना है।",
    example: "The founder of a 40-person technology company believed he had a high-performing team. The Team Consciousness Audit revealed: 78% of his team would not voice concerns in meetings. His top performer — the one person most likely to challenge direction — was rated as 'difficult' in his performance review. Within 6 months of implementing the audit findings, two things happened: his 'difficult' high performer identified a product flaw that would have cost ₹1.8 crore in post-launch fixes. And his meeting quality transformed — because people started saying what they actually thought.",
    example_hi: "एक 40-person technology company के founder का believe था कि उसके पास high-performing team है। Team Consciousness Audit ने reveal किया: 78% team meetings में concerns voice नहीं करती। उसका top performer — वो person जो सबसे ज़्यादा direction को challenge करता — performance review में 'difficult' rate था। Audit findings implement करने के 6 months के अंदर, दो चीज़ें हुईं: उसके 'difficult' high performer ने एक product flaw identify किया जो post-launch fixes में ₹1.8 crore cost करता। और उसकी meeting quality transform हुई — क्योंकि लोग actually जो सोचते थे वो कहने लगे।",
    gita_insight: "The most dangerous person in any organisation is not the underperformer. It is the high performer who has stopped telling you the truth. When your best people go quiet, you have not gained harmony. You have lost signal.",
    gita_insight_hi: "किसी भी organisation में सबसे dangerous person underperformer नहीं है। वो high performer है जिसने आपको truth बताना बंद कर दिया है। जब आपके best लोग quiet हो जाते हैं, तो आपने harmony नहीं gain की। आपने signal lose किया है।",
    connects_to: [4, 6, 18]
  },

  18: {
    en: "Your Network is Your Real Net Worth",
    hi: "आपका नेटवर्क ही आपकी असली नेटवर्थ है",
    icon: "🌐",
    module_color: "#FF6B9D",
    hook: "The opportunities that will define the next decade of your professional life will not come from job boards, cold applications, or algorithm-driven recommendations. They will come from three to five specific conversations with people who already trust you.",
    hook_hi: "जो opportunities आपके professional life के अगले decade को define करेंगी वो job boards, cold applications, या algorithm-driven recommendations से नहीं आएंगी। वो तीन से पाँच specific conversations से आएंगी उन लोगों के साथ जो already आप पर trust करते हैं।",
    pain: "Networking is one of the most universally disliked professional activities — because most people do it wrong. They collect contacts rather than build relationships. They show up when they need something rather than when they have something to offer. They treat their network as a resource to extract from rather than an ecosystem to contribute to. The result: a large address book and a shallow network — exactly the inverse of what creates real opportunity.",
    pain_hi: "Networking सबसे universally disliked professional activities में से एक है — क्योंकि ज़्यादातर लोग इसे wrong तरीके से करते हैं। वो relationships build करने की बजाय contacts collect करते हैं। जब कुछ चाहिए तब show up होते हैं बजाय जब कुछ offer करने के लिए हो। अपने network को contribute करने के ecosystem की बजाय extract करने के resource की तरह treat करते हैं। Result: एक बड़ी address book और एक shallow network — exactly उसका inverse जो real opportunity create करता है।",
    insight: "Your network is not the number of people who know your name. It is the number of people who would interrupt their day to help you — and whom you would do the same for. This is a much smaller number. And it is the only number that matters. The research on social capital is unambiguous: weak ties introduce you to opportunities; strong ties get you them.",
    insight_hi: "आपका network उन लोगों की number नहीं है जो आपका नाम जानते हैं। यह उन लोगों की number है जो आपकी help के लिए अपना दिन interrupt करेंगे — और जिनके लिए आप वही करेंगे। यह बहुत smaller number है। और यही एकमात्र number है जो matter करता है। Social capital पर research unambiguous है: weak ties आपको opportunities से introduce कराते हैं; strong ties उन्हें दिलाते हैं।",
    tool_name: "The Strategic Relationship Architecture",
    tool_desc: "Identify 15 people: 5 who are where you want to be in 10 years (mentors), 5 who are where you are now but in different fields (peers), and 5 who are where you were 5 years ago (those you can contribute to). Invest in each relationship before you need anything. The architecture is your network — not your contact list. Review and update it annually.",
    tool_desc_hi: "15 लोगों को identify करो: 5 जो 10 साल में आप जहाँ होना चाहते हैं वहाँ हैं (mentors), 5 जो अभी आप जहाँ हैं वहाँ हैं लेकिन different fields में (peers), और 5 जो 5 साल पहले आप जहाँ थे वहाँ हैं (जिनके लिए आप contribute कर सकते हैं)। कुछ भी need करने से पहले हर relationship में invest करो। Architecture आपका network है — आपकी contact list नहीं। इसे annually review और update करो।",
    example: "A mid-career professional spent 12 years building what she believed was a strong network — 2,400 LinkedIn connections, regular conference attendance, an inbox full of people who knew her name. When she was made redundant, she reached out to 47 people. Four responded meaningfully. The Strategic Relationship Architecture exercise revealed she had mistaken visibility for relationship. She rebuilt her network around 18 deep connections over 18 months. Her next role came from connection number 7 — someone she had mentored three years earlier, who was now in a position to hire her.",
    example_hi: "एक mid-career professional ने 12 साल एक strong network build करने में spend किए — 2,400 LinkedIn connections, regular conference attendance, एक inbox full of people जो उसका नाम जानते थे। जब redundant हुई, उसने 47 लोगों को reach out किया। चार ने meaningfully respond किया। Strategic Relationship Architecture exercise ने reveal किया कि उसने visibility को relationship समझ लिया था। उसने 18 months में 18 deep connections के around network rebuild किया। अगला role connection number 7 से आया — कोई जिसे उसने तीन साल पहले mentor किया था, जो अब उसे hire करने की position में था।",
    gita_insight: "Your network is a reflection of who you have chosen to invest in. And it will return — with interest — exactly the quality of investment you have made. You cannot extract from a network you have not built. You cannot build a network you have not given to.",
    gita_insight_hi: "आपका network इसका reflection है कि आपने किसमें invest करना choose किया है। And it will return — with interest — exactly वो quality of investment जो आपने की है। आप उस network से extract नहीं कर सकते जो आपने build नहीं की। आप वो network build नहीं कर सकते जिसे आपने give नहीं किया।",
    connects_to: [4, 11, 17]
  }
};

/* --- chunk --- */

function toggle(header) {
    const module = header.parentElement;
    module.classList.toggle('open');
  }
  function toggleInner(id) {
    document.getElementById(id).classList.toggle('open');
  }
  function switchFw(fw) {
    document.querySelectorAll('.fw-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.fw-panel').forEach(p => p.classList.remove('active'));
    document.querySelector('[data-fw="'+fw+'"]').classList.add('active');
    document.getElementById('fw-'+fw).classList.add('active');
  }

/* --- chunk --- */

function openAcademyOverlay(id) {
  if (id === 'edu-school') { 
    setTimeout(function(){ if(typeof SchoolApp!=="undefined") SchoolApp.render(); }, 50);
  }
  if (id.startsWith('tpo-co') || id.startsWith('tpo-brp') || id.startsWith('tpo-da') || id.startsWith('tpo-clm') || id.startsWith('tpo-iv') || id.startsWith('tpo-mcm')) {
    const pMap = {'tpo-co':0,'tpo-brp':1,'tpo-da':2,'tpo-clm':3,'tpo-iv':4,'tpo-mcm':5};
    currentTpoPillar = pMap[id];
    renderTpoPillar(currentTpoPillar);
    const ov = document.getElementById('tpo-pillar-overlay');
    ov.style.display = 'block'; ov.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
    return;
  }
  const el = document.getElementById('ac-overlay-' + id);
  if (!el) return;
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeAcademyOverlay(id) {
  const el = document.getElementById('ac-overlay-' + id);
  if (!el) return;
  el.style.display = 'none';
  // Only restore scroll if no other overlay is open
  const anyOpen = ['tpo','programs','corporate','school','ai-era','pricing']
    .some(k => {
      const o = document.getElementById('ac-overlay-' + k);
      return o && o.style.display === 'block';
    });
  if (!anyOpen) document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

/* --- chunk --- */

function openAuditOverlay(id) {
  const el = document.getElementById('auo-overlay-' + id);
  if (!el) return;
  closeMega();
  el.style.display = 'block';
  el.scrollTop = 0;
  const backdrop = document.getElementById('auditOverlay');
  if (backdrop) backdrop.style.display = 'block';
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeAuditOverlay(id) {
  const el = document.getElementById('auo-overlay-' + id);
  if (!el) return;
  el.style.display = 'none';
  const auditKeys = ['why','parameters','process','gcs-score','individual','org','benefits','cost','reports','nci','pricing','training','partner'];
  const anyOpen = auditKeys.some(k => {
    const o = document.getElementById('auo-overlay-' + k);
    return o && o.style.display === 'block';
  });
  if (!anyOpen) {
    const backdrop = document.getElementById('auditOverlay');
    if (backdrop) backdrop.style.display = 'none';
    document.body.style.overflow = '';
    document.body.classList.remove('overlay-open');
  }
}

/* --- chunk --- */

function openLCSOverlay() {
  const el = document.getElementById('lcs-overlay');
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}
function closeLCSOverlay() {
  document.getElementById('lcs-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

/* --- chunk --- */

const wgChapters = [
  // ── CHAPTER 01 ─────────────────────────────────────────────────────────────
  {
    num:"01", lang:{
      hi:{
        tag:"Why GITA · Chapter 01",
        title:"AI युग: बदलाव और बेरोज़गारी",
        hero:"यह सिर्फ तकनीक का बदलाव नहीं — यह भारत के करोड़ों रोज़गारों का सबसे बड़ा खतरा भी है",
        desc:"21वीं सदी के तीसरे दशक में दुनिया एक ऐसे परिवर्तन से गुजर रही है जो औद्योगिक क्रांति और इंटरनेट क्रांति से भी गहरा है। AI अब केवल tool नहीं रहा — वह निर्णय लेता है, विश्लेषण करता है, लिखता है, design करता है। और जब machine सोचने लगे, तब इंसान की सोच की quality ही उसकी असली पहचान बनती है।",
        quote:"जब AI routine सोच करने लगे, तो human thinking का मूल्य exponential हो जाता है — या शून्य।",
        stats:[
          {n:"2.7M", l:"भारत में AI से jobs खतरे में 2031 तक — NITI Aayog, Oct 2025"},
          {n:"19%", l:"भारत में urban youth unemployment (15-29 आयु, 2025) — सरकारी आँकड़े"},
          {n:"60%+", l:"Formal sector jobs AI automation से प्रभावित होंगी 2030 तक — WEF 2025"}
        ],
        points:[
          {t:"Routine thinking का automation", d:"Data analysis, content writing, basic programming, customer support — ये सब AI कर सकता है। जो बचेगा वो है: complex reasoning, ethical judgment, creative strategy।"},
          {t:"दो श्रेणियों की अर्थव्यवस्था", d:"तेज़ी से उभर रही हैं दो categories — High-level thinkers जो AI को direct करेंगे, और routine workers जो AI के instructions पर काम करेंगे। Middle class knowledge jobs सबसे ज़्यादा खतरे में।"},
          {t:"भारत में AI बेरोज़गारी: एक आने वाला तूफान", d:"NITI Aayog की October 2025 की report के अनुसार AI 2031 तक भारत में 2.7 million jobs खत्म कर सकता है। Tech services में headcount 7.5-8 million से घटकर 6 million हो सकती है। TCS ने 2025 में 12,000+ jobs काटे — भारत का सबसे बड़ा layoff। India का youth unemployment rate पहले से ही 19% (urban, 15-29 age group, 2025)। और यह सिर्फ शुरुआत है।"},
          {t:"भारत की तैयारी शून्य के करीब", d:"भारत में AI tools का use बढ़ रहा है लेकिन AI thinking architecture पर institutional काम नगण्य है। WEF Future of Jobs Report 2025 के अनुसार 60%+ formal sector jobs AI से प्रभावित होंगी। हम consumers बन रहे हैं — creators नहीं।"}
        ],
        response:"GITA वह institution है जो इस shift को national priority बनाता है — thinking capability को measurable, trainable और certifiable बनाकर।",
        outcome:"भारत AI का उपभोक्ता नहीं, architect बने।",
        sources:[
          {name:"NITI Aayog: Roadmap for Job Creation in AI Economy (Oct 2025)", date:"Oct 2025", url:"https://niti.gov.in/sites/default/files/2025-10/Roadmap_for_Job_Creation_in_the_AI_Economy.pdf"},
          {name:"WEF Future of Jobs Report 2025", date:"Jan 2025", url:"https://www.weforum.org/publications/the-future-of-jobs-report-2025/"}
        ]
      },
      en:{
        tag:"Why GITA · Chapter 01",
        title:"The AI Era: Transformation & Unemployment",
        hero:"This is not just a technology shift — it is simultaneously the greatest threat to millions of Indian livelihoods",
        desc:"In the third decade of the 21st century, the world is undergoing a transformation deeper than the Industrial Revolution and the Internet Revolution combined. AI no longer merely assists — it decides, analyzes, writes, and designs. When machines begin to think, the quality of human thinking becomes the only irreplaceable differentiator.",
        quote:"When AI handles routine thinking, human thinking either becomes exponentially valuable — or worthless.",
        stats:[
          {n:"2.7M", l:"Indian jobs at risk from AI by 2031 — NITI Aayog, October 2025 report"},
          {n:"19%", l:"Urban youth unemployment in India (ages 15-29, 2025) — govt data"},
          {n:"60%+", l:"Formal sector jobs vulnerable to AI automation by 2030 — WEF Future of Jobs 2025"}
        ],
        points:[
          {t:"Automation of routine thinking", d:"Data analysis, content writing, basic programming, customer support — AI can handle all of this. What remains irreplaceable: complex reasoning, ethical judgment, creative strategy."},
          {t:"A two-tier knowledge economy", d:"Two categories are rapidly emerging — High-level thinkers who will direct AI, and routine workers who will follow AI's instructions. Middle-class knowledge jobs face the greatest displacement risk."},
          {t:"India's AI unemployment crisis: a coming storm", d:"NITI Aayog's October 2025 report warns AI could eliminate 2.7 million Indian jobs by 2031. Tech services headcount could fall from 7.5-8 million to 6 million. TCS cut 12,000+ jobs in 2025 — its largest layoff ever. India's urban youth unemployment (ages 15-29) already stands at 19% (2025). And this is just the beginning."},
          {t:"India's preparation: near zero", d:"AI tool adoption in India is rising, but institutional work on AI thinking architecture is negligible. WEF Future of Jobs Report 2025 projects 60%+ of formal sector jobs will be impacted by AI. We are becoming consumers — not creators."}
        ],
        response:"GITA is the institution that makes this shift a national priority — by making thinking capability measurable, trainable, and certifiable.",
        outcome:"India becomes an architect of AI — not merely a consumer.",
        sources:[
          {name:"NITI Aayog: Roadmap for Job Creation in AI Economy (Oct 2025)", date:"Oct 2025", url:"https://niti.gov.in/sites/default/files/2025-10/Roadmap_for_Job_Creation_in_the_AI_Economy.pdf"},
          {name:"WEF Future of Jobs Report 2025", date:"Jan 2025", url:"https://www.weforum.org/publications/the-future-of-jobs-report-2025/"}
        ]
      }
    }
  },

  // ── CHAPTER 02 ─────────────────────────────────────────────────────────────
  {
    num:"02", lang:{
      hi:{
        tag:"Why GITA · Chapter 02",
        title:"भारत का Thinking Deficit",
        hero:"करोड़ों डिग्रियाँ — लेकिन deep thinking करने वाले कहाँ हैं?",
        desc:"भारत हर साल लाखों engineers, doctors, MBAs पैदा करता है। लेकिन जब complex decisions लेने की बात आती है, जब disruptive ideas की ज़रूरत होती है, जब systemic problems को solve करना होता है — तो एक गहरा vacuum दिखता है। यह degree की कमी नहीं है। यह thinking training की structural absence है।",
        quote:"हमने लोगों को जानकारी देना सीखा — सोचना सिखाना भूल गए।",
        stats:[
          {n:"1.5 cr+", l:"हर साल engineering graduates — लेकिन 80% industry-ready नहीं"},
          {n:"3rd", l:"दुनिया का तीसरा सबसे बड़ा higher education system — thinking quality में कहाँ?"},
          {n:"60%", l:"भारतीय graduates को first job में reskilling की ज़रूरत — NASSCOM"}
        ],
        points:[
          {t:"शिक्षा का तीन-बिंदु जाल", d:"Syllabus completion, exam performance, degree acquisition — इन तीन goals के लिए optimize की गई system में deep reasoning, intellectual curiosity और strategic thinking कहीं fit नहीं होती।"},
          {t:"Risk aversion की संस्कृति", d:"भारत में युवा safe careers को prefer करते हैं, institutions risky research से बचते हैं, companies बड़े experiments नहीं करतीं। AI युग में यह मानसिकता सबसे बड़ी बाधा बनेगी।"},
          {t:"Thinking का कोई measurement नहीं", d:"IQ मापते हैं, academic scores मापते हैं — लेकिन practical decision intelligence, complex problem-solving depth, strategic reasoning — इनका कोई standard नहीं। जो measure नहीं होता, वो develop नहीं होता।"}
        ],
        response:"GITA पहली बार thinking को measurable बनाता है। GCS framework से individual की cognitive capability का assessment — school से boardroom तक।",
        outcome:"भारत degree factory से thinking powerhouse बने.",
        sources:[
          {name:"India Skills Report 2025 – Wheebox/CII", date:"2025", url:"https://wheebox.com/india-skills-report.htm"},
          {name:"NASSCOM IT-BPM Sector Strategic Review 2025", date:"2025", url:"https://nasscom.in/knowledge-center/publications/it-bpm-sector-india-strategic-review-2025"}
        ]
      },
      en:{
        tag:"Why GITA · Chapter 02",
        title:"India's Thinking Deficit",
        hero:"Millions of degrees — but where are the deep thinkers?",
        desc:"India produces millions of engineers, doctors, and MBAs every year. But when complex decisions need to be made, when disruptive ideas are needed, when systemic problems must be solved — a profound vacuum appears. This is not a shortage of degrees. This is the structural absence of thinking training.",
        quote:"We learned to give people information — and forgot to teach them to think.",
        stats:[
          {n:"1.5M+", l:"Engineering graduates annually — but 80% are not industry-ready"},
          {n:"3rd", l:"World's third-largest higher education system — where does thinking quality rank?"},
          {n:"60%", l:"Indian graduates need reskilling for their first job — NASSCOM"}
        ],
        points:[
          {t:"The three-point education trap", d:"Syllabus completion, exam performance, degree acquisition — a system optimised for these three goals has no room for deep reasoning, intellectual curiosity, or strategic thinking."},
          {t:"A culture of risk aversion", d:"Indian youth prefer safe careers, institutions avoid risky research, companies hesitate at big experiments. In the AI era, this mindset will become the greatest barrier to progress."},
          {t:"No measurement for thinking", d:"We measure IQ, we measure academic scores — but practical decision intelligence, complex problem-solving depth, strategic reasoning have no standard. What cannot be measured cannot be developed."}
        ],
        response:"GITA makes thinking measurable for the first time. The GCS framework enables cognitive capability assessment — from school to boardroom.",
        outcome:"India transforms from a degree factory into a thinking powerhouse.",
        sources:[
          {name:"India Skills Report 2025 – Wheebox/CII", date:"2025", url:"https://wheebox.com/india-skills-report.htm"},
          {name:"NASSCOM IT-BPM Sector Strategic Review 2025", date:"2025", url:"https://nasscom.in/knowledge-center/publications/it-bpm-sector-india-strategic-review-2025"}
        ]
      }
    }
  },

  // ── CHAPTER 03 ─────────────────────────────────────────────────────────────
  {
    num:"03", lang:{
      hi:{
        tag:"Why GITA · Chapter 03",
        title:"GCC अर्थव्यवस्था और भारत की असमानता",
        hero:"1,700 GCC, लाखों jobs — लेकिन सिर्फ 5 शहरों तक सिमटी क्रांति",
        desc:"पिछले दशक में भारत में Global Capability Centers (GCC) की संख्या तेज़ी से बढ़ी है। दुनिया की बड़ी companies — JP Morgan, Goldman Sachs, Google, Microsoft — अपने AI, analytics और strategic operations भारत से चला रही हैं। यह एक historic opportunity है। लेकिन इसका फायदा सिर्फ कुछ शहरों को मिल रहा है।",
        quote:"GCC की क्रांति भारत में आई — लेकिन पूरे भारत के लिए नहीं आई।",
        stats:[
          {n:"1,700+", l:"भारत में GCC centers — 2025 तक 2,500 होने का अनुमान"},
          {n:"₹4.46L Cr", l:"GCC sector का annual revenue — और तेज़ी से बढ़ रहा है"},
          {n:"5 शहर", l:"Bengaluru, Hyderabad, Pune, Chennai, Gurugram — 90%+ GCC यहीं"}
        ],
        points:[
          {t:"बाकी भारत बाहर क्यों?", d:"Problem सिर्फ infrastructure की नहीं है। GCC को चाहिए analytical thinking, systems thinking, decision intelligence — जो traditional education में develop नहीं होती। High cognitive workforce का अभाव ही असली barrier है।"},
          {t:"बेरोजगारी और असमानता का connection", d:"GCC जहाँ नहीं पहुँचता, वहाँ high-paying jobs नहीं आतीं। AI के आने से middle-level routine jobs और कम होंगी। जिन regions में thinking capability नहीं है, वहाँ unemployment crisis गहरा होगा।"},
          {t:"यह policy failure नहीं, thinking infrastructure failure है", d:"Government policies GCC को tier-2 cities में ले जाना चाहती हैं। लेकिन बिना thinking-ready workforce के, GCC वहाँ survive नहीं करेंगे। पहले workforce, फिर GCC।"}
        ],
        response:"GITA thinking-ready workforce बनाने का वह infrastructure है जो GCC को पूरे भारत में फैलने देगा — न सिर्फ 5 शहरों में।",
        outcome:"GCC की क्रांति हर भारतीय शहर तक पहुँचे.",
        sources:[
          {name:"NASSCOM GCC India Report 2025", date:"2025", url:"https://nasscom.in/knowledge-center/publications/gcc-india-2025"},
          {name:"Economic Times: India GCC Landscape", date:"2025", url:"https://economictimes.indiatimes.com/tech/information-tech/india-emerges-as-top-destination-for-gccs/articleshow/105327066.cms"}
        ]
      },
      en:{
        tag:"Why GITA · Chapter 03",
        title:"GCC Economy & India's Inequality",
        hero:"1,700 GCCs, millions of jobs — but a revolution confined to just 5 cities",
        desc:"Over the past decade, Global Capability Centers in India have grown rapidly. Major global companies — JP Morgan, Goldman Sachs, Google, Microsoft — are running their AI, analytics, and strategic operations from India. This is a historic opportunity. But its benefits are reaching only a handful of cities.",
        quote:"The GCC revolution came to India — but it did not come for all of India.",
        stats:[
          {n:"1,700+", l:"GCC centers in India — projected to reach 2,500 by 2025"},
          {n:"₹4.46L Cr", l:"Annual GCC sector revenue — and growing rapidly"},
          {n:"5 cities", l:"Bengaluru, Hyderabad, Pune, Chennai, Gurugram — host 90%+ of all GCCs"}
        ],
        points:[
          {t:"Why is the rest of India excluded?", d:"The barrier is not just infrastructure. GCCs need analytical thinking, systems thinking, decision intelligence — capabilities that traditional education does not develop. The absence of a high-cognitive workforce is the real barrier."},
          {t:"The unemployment-inequality connection", d:"Where GCCs do not reach, high-paying jobs do not follow. As AI eliminates middle-level routine jobs, regions without thinking capability will face a deepening unemployment crisis."},
          {t:"This is not a policy failure — it is a thinking infrastructure failure", d:"Government policies aim to take GCCs to tier-2 cities. But without a thinking-ready workforce, GCCs will not survive there. Build the workforce first. Then the GCCs will follow."}
        ],
        response:"GITA is the thinking infrastructure that enables GCCs to expand across India — not just 5 cities.",
        outcome:"The GCC revolution reaches every Indian city.",
        sources:[
          {name:"NASSCOM GCC India 2025 Report", date:"2025", url:"https://nasscom.in/knowledge-center/publications/gcc-india-2025"},
          {name:"Economic Times: India GCC Landscape", date:"2025", url:"https://economictimes.indiatimes.com/tech/information-tech/india-emerges-as-top-destination-for-gccs/articleshow/105327066.cms"}
        ]
      }
    }
  },

  // ── CHAPTER 04 ─────────────────────────────────────────────────────────────
  {
    num:"04", lang:{
      hi:{
        tag:"Why GITA · Chapter 04",
        title:"भारतीय कॉर्पोरेट जगत का आईना",
        hero:"Apple अकेले $4 Trillion हो गई — भारत की पूरी GDP से बड़ी। और भारत में एक भी $300B brand नहीं। यह capital की कमी नहीं — सोच की सीमा है।",
        desc:"2024 में Apple ने $4 Trillion का milestone touch किया — उस वक्त भारत की पूरी GDP $3.7 Trillion थी। एक company ने पूरे देश की economy को पीछे छोड़ दिया। 2026 में Apple की brand value अकेले ~$600 Billion है। भारत की सबसे बड़ी company Reliance Industries की market cap March 2026 में ~$207 Billion है (source: companiesmarketcap.com)। यह तुलना brutal है — लेकिन honest भी। और इसका कारण पूंजी नहीं, पूंजी बाज़ार नहीं, talent भी नहीं — यह thinking architecture की सीमा है।",
        quote:"भारत के पास talent है, market है, capital है — लेकिन bold thinking की संस्कृति अभी बन रही है।",
        stats:[
          {n:"$4T", l:"Apple ने $4 Trillion touch किया — उस वक्त भारत की पूरी GDP ($3.7T) से भी बड़ा"},
          {n:"$600B", l:"Apple की brand value अकेले 2026 में — भारत की किसी भी company की total value से दोगुनी"},
          {n:"~$207B", l:"Reliance Industries — भारत की सबसे बड़ी company, March 2026 market cap (source: companiesmarketcap.com). Apple की brand value से 2.3x कम"}
        ],
        points:[
          {t:"Short-term thinking का जाल", d:"भारतीय corporate culture में decisions अक्सर quarterly profits, risk minimization और safe bets पर focus करती हैं। Long-term disruptive vision — जो Apple, Amazon, Tesla को बड़ा बनाती है — वो यहाँ exception है, rule नहीं।"},
          {t:"Cognitive risk aversion", d:"Education system से आई risk-aversion boardrooms तक पहुँचती है। बड़े बदलाव के बजाय incremental improvements prefer की जाती हैं। यही कारण है कि भारत में IT services का boom हुआ — product innovation का नहीं।"},
          {t:"बदलाव हो रहा है — लेकिन काफी नहीं", d:"Reliance, Tata, HDFC — ये बड़े हैं। लेकिन वैश्विक brand power और disruptive innovation में पीछे हैं। नई generation के startups अच्छी शुरुआत हैं — लेकिन thinking infrastructure के बिना यह potential अधूरा रहेगा।"}
        ],
        response:"GITA corporate India को वह thinking framework देता है जो short-term execution से long-term strategic innovation की तरफ shift करने में मदद करे।",
        outcome:"भारत से अगली पीढ़ी की global companies पैदा हों.",
        sources:[
          {name:"Interbrand Best Global Brands 2025 (Official)", date:"Oct 15, 2025", url:"https://interbrand.com/best-global-brands/global/"},
          {name:"Reliance Industries Market Cap – companiesmarketcap.com", date:"Mar 2026", url:"https://companiesmarketcap.com/india/largest-companies-in-india-by-market-cap/"}
        ]
      },
      en:{
        tag:"Why GITA · Chapter 04",
        title:"The Corporate Mirror",
        hero:"Apple alone crossed $4 Trillion — surpassing India's entire GDP. Yet India has no company worth $300B. This is not a capital problem. It is a thinking architecture problem.",
        desc:"In 2024, Apple touched the $4 Trillion milestone — at that point exceeding India's entire GDP of $3.7 Trillion. One company had surpassed an entire nation's economy. In 2026, Apple's brand value alone stands at ~$600 Billion. India's largest company, Reliance Industries, has a market cap of ~$207 Billion as of March 2026 (source: companiesmarketcap.com). This comparison is brutal — but honest. The cause is not capital, not markets, not talent — it is a limitation of thinking architecture.",
        quote:"India has the talent, the market, and the capital — the culture of bold thinking is still being built.",
        stats:[
          {n:"$4T", l:"Apple touched $4 Trillion — exceeding India's entire GDP ($3.7T) at that moment"},
          {n:"$600B", l:"Apple's brand value alone in 2026 — double the total value of India's largest company"},
          {n:"~$207B", l:"Reliance Industries — India's largest company by market cap, March 2026 (source: companiesmarketcap.com). Still 2.3x less than Apple's brand value alone"}
        ],
        points:[
          {t:"The short-term thinking trap", d:"Indian corporate decisions typically focus on quarterly profits, risk minimization, and safe bets. Long-term disruptive vision — the kind that built Apple, Amazon, and Tesla — is the exception here, not the rule."},
          {t:"Cognitive risk aversion", d:"The risk-aversion instilled by the education system reaches the boardroom. Incremental improvements are preferred over transformative change. This is why India had an IT services boom — not a product innovation boom."},
          {t:"Change is happening — but not fast enough", d:"Reliance, Tata, HDFC — these are large. But they lag in global brand power and disruptive innovation. The new generation of startups is a promising start — but without thinking infrastructure, this potential will remain incomplete."}
        ],
        response:"GITA gives corporate India the thinking framework needed to shift from short-term execution to long-term strategic innovation.",
        outcome:"The next generation of global companies is built in India.",
        sources:[
          {name:"Interbrand Best Global Brands 2025 (Official)", date:"Oct 15, 2025", url:"https://interbrand.com/best-global-brands/global/"},
          {name:"Reliance Industries Market Cap – companiesmarketcap.com", date:"Mar 2026", url:"https://companiesmarketcap.com/india/largest-companies-in-india-by-market-cap/"}
        ]
      }
    }
  },

  // ── CHAPTER 05 ─────────────────────────────────────────────────────────────
  {
    num:"05", lang:{
      hi:{
        tag:"Why GITA · Chapter 05",
        title:"Thinking Economy: भविष्य की currency",
        hero:"हर युग की अपनी currency होती है — AI युग की currency है: high quality thinking",
        desc:"औद्योगिक युग में जीत मशीनों से मिली। सूचना युग में data और software ने power दी। AI युग में — जब AI खुद data analyze करेगा, software लिखेगा, decisions recommend करेगा — तब एकमात्र irreplaceable resource होगा: किसी इंसान की original, deep, strategic thinking।",
        quote:"AI सब कुछ automate कर सकता है — सिवाय उस सोच के जो यह तय करे कि automate क्या करना है।",
        stats:[
          {n:"$15.7T", l:"AI का global GDP में projected contribution by 2030 — PwC"},
          {n:"85%", l:"Future jobs जो अभी exist नहीं करतीं — thinking skills पर based होंगी"},
          {n:"10x", l:"Decision intelligence में trained professionals की market value — industry estimates"}
        ],
        points:[
          {t:"Companies का अगला competitive advantage", d:"जब AI सभी का production cost same कर दे, तो differentiation कहाँ से होगी? Decision quality से। जो company बेहतर सोचेगी, बेहतर decide करेगी — वही जीतेगी। यह एक नया industry बन रहा है: Decision Intelligence।"},
          {t:"Thinking Economy का उदय", d:"Consulting, strategy, cognitive analysis, AI oversight — ये सब एक नए sector में merge हो रहे हैं। McKinsey, BCG जैसी firms पहले से इसमें invest कर रही हैं। भारत इस wave का leader बन सकता है — अगर अभी तैयारी हो।"},
          {t:"Stanford, MIT, Harvard पहले से काम कर रहे हैं", d:"Human-AI Cognitive Systems, Augmented Cognition, Decision Intelligence — दुनिया के top institutions इस पर research कर रहे हैं। भारत में institutional-level काम अभी नगण्य है। यह gap जितना बड़ा होगा, उतना नुकसान।"}
        ],
        response:"GITA Thinking Economy की foundation है। GCS certification उस economy का passport बनेगा।",
        outcome:"भारत Thinking Economy का global hub बने.",
        sources:[
          {name:"PwC: AI contribution $15.7T to global GDP by 2030", date:"2023", url:"https://www.pwc.com/gx/en/issues/artificial-intelligence/publications/artificial-intelligence-study.html"},
          {name:"WEF Future of Jobs 2025", date:"Jan 2025", url:"https://www.weforum.org/publications/the-future-of-jobs-report-2025/"}
        ]
      },
      en:{
        tag:"Why GITA · Chapter 05",
        title:"Thinking Economy: The Future Currency",
        hero:"Every era has its own currency — the currency of the AI era is high-quality thinking",
        desc:"The Industrial Age was won with machines. The Information Age was powered by data and software. In the AI Age — when AI itself analyzes data, writes software, and recommends decisions — the only irreplaceable resource will be a human being's original, deep, strategic thinking.",
        quote:"AI can automate everything — except the thinking that determines what should be automated.",
        stats:[
          {n:"$15.7T", l:"AI's projected contribution to global GDP by 2030 — PwC"},
          {n:"85%", l:"Future jobs that do not yet exist — will be based on thinking skills"},
          {n:"10x", l:"Market value of professionals trained in decision intelligence — industry estimates"}
        ],
        points:[
          {t:"The next corporate competitive advantage", d:"When AI equalises production costs across all players, where will differentiation come from? Decision quality. The company that thinks better, decides better — wins. A new industry is forming: Decision Intelligence."},
          {t:"The rise of the Thinking Economy", d:"Consulting, strategy, cognitive analysis, AI oversight — these are merging into a new sector. Firms like McKinsey and BCG are already investing in it. India can lead this wave — if preparation begins now."},
          {t:"Stanford, MIT, Harvard are already working on this", d:"Human-AI Cognitive Systems, Augmented Cognition, Decision Intelligence — the world's top institutions are deep in this research. India's institutional-level work here is negligible. The larger this gap grows, the greater the damage."}
        ],
        response:"GITA is the foundation of the Thinking Economy. GCS certification will become the passport to that economy.",
        outcome:"India becomes the global hub of the Thinking Economy.",
        sources:[
          {name:"PwC: AI to contribute $15.7 trillion to global GDP by 2030", date:"2023", url:"https://www.pwc.com/gx/en/issues/artificial-intelligence/publications/artificial-intelligence-study.html"},
          {name:"WEF Future of Jobs 2025", date:"Jan 2025", url:"https://www.weforum.org/publications/the-future-of-jobs-report-2025/"}
        ]
      }
    }
  },

  // ── CHAPTER 06 ─────────────────────────────────────────────────────────────
  {
    num:"06", lang:{
      hi:{
        tag:"Why GITA · Chapter 06",
        title:"Global Cognitive Standard (GCS)",
        hero:"CIBIL score creditworthiness मापता है — GCS thinking capability मापेगा",
        desc:"आज दुनिया में creditworthiness के लिए CIBIL है, language के लिए IELTS है, university के लिए QS ranking है, quality के लिए ISO है। लेकिन thinking capability — जो AI युग में सबसे मूल्यवान होगी — उसका कोई global standard नहीं है। यह gap भारत के लिए एक ऐतिहासिक opportunity है।",
        quote:"जो measure नहीं होता, वो develop नहीं होता। जो develop नहीं होता, वो compete नहीं कर सकता।",
        stats:[
          {n:"0", l:"दुनिया में thinking capability का कोई universally accepted standard नहीं"},
          {n:"₹2L Cr+", l:"India का professional certification market — thinking certification उसमें नहीं"},
          {n:"2031", l:"तक cognitive assessment market $8B+ होगा — लेकिन कोई Indian player नहीं"}
        ],
        points:[
          {t:"GCS क्या measure करेगा?", d:"Reasoning ability, analytical thinking, problem solving depth, decision intelligence, systems thinking, creative cognition — एक comprehensive 0-1000 scale पर। सिर्फ 'smart' नहीं — कितना strategically smart।"},
          {t:"Future में companies GCS score देखेंगी", d:"जैसे आज banks credit score देखते हैं, कल की companies hiring में GCS देखेंगी। जिस candidate की cognitive quality proven है, उसकी value automatically higher होगी। यह भारत से build होने वाला global standard बन सकता है।"},
          {t:"भारत से global standard — यही vision है", d:"अगर GCS भारत से develop हो, तो यह India को global cognitive authority बनाएगा। जैसे IELTS ने UK को language authority बनाया। यह सिर्फ education product नहीं — यह geopolitical soft power है।"}
        ],
        response:"GITA GCS develop कर रहा है — दुनिया का पहला comprehensive thinking capability standard।",
        outcome:"भारत global cognitive standards set करे — follow न करे.",
        sources:[{name:"Cognitive Assessment Market Report – MarketsandMarkets", date:"2024", url:"https://www.marketsandmarkets.com/Market-Reports/cognitive-assessment-market.html"}]
      },
      en:{
        tag:"Why GITA · Chapter 06",
        title:"Global Cognitive Standard (GCS)",
        hero:"CIBIL measures creditworthiness — GCS will measure thinking capability",
        desc:"The world has CIBIL for creditworthiness, IELTS for language, QS rankings for universities, ISO for quality. But thinking capability — the most valuable asset in the AI era — has no global standard. This gap is a historic opportunity for India.",
        quote:"What cannot be measured cannot be developed. What cannot be developed cannot compete.",
        stats:[
          {n:"0", l:"No universally accepted standard for thinking capability exists anywhere in the world"},
          {n:"₹2L Cr+", l:"India's professional certification market — thinking certification absent"},
          {n:"2031", l:"Cognitive assessment market will exceed $8B — but no Indian player exists"}
        ],
        points:[
          {t:"What will GCS measure?", d:"Reasoning ability, analytical thinking, problem-solving depth, decision intelligence, systems thinking, creative cognition — on a comprehensive 0-1000 scale. Not just 'smart' — but how strategically smart."},
          {t:"Future companies will check GCS scores", d:"Just as banks check credit scores today, tomorrow's companies will check GCS in hiring. A candidate with a proven cognitive quality profile will command a higher market value. This global standard can be built from India."},
          {t:"A global standard from India — that is the vision", d:"If GCS is developed from India, it will establish India as the global cognitive authority. Just as IELTS made the UK a language authority. This is not just an education product — it is geopolitical soft power."}
        ],
        response:"GITA is developing GCS — the world's first comprehensive thinking capability standard.",
        outcome:"India sets global cognitive standards — rather than following them.",
        sources:[{name:"Cognitive Assessment Market Report – MarketsandMarkets", date:"2024", url:"https://www.marketsandmarkets.com/Market-Reports/cognitive-assessment-market.html"}]
      }
    }
  },

  // ── CHAPTER 07 ─────────────────────────────────────────────────────────────
  {
    num:"07", lang:{
      hi:{
        tag:"Why GITA · Chapter 07",
        title:"Thinking Auditors: भारत का नया वैश्विक निर्यात",
        hero:"IT के बाद भारत का अगला बड़ा export क्या होगा? Cognitive Consulting।",
        desc:"1990s में भारत ने IT services में global leadership ली। software engineers दुनिया भर में गए। आज वह model evolve हो रहा है। AI basic coding कर सकता है। लेकिन एक नया profession उभर रहा है जो AI नहीं कर सकता: Thinking Auditor — जो organizations की decision quality audit करे, cognitive biases identify करे, strategic thinking frameworks बनाए।",
        quote:"IT ने भारत को दुनिया का back office बनाया — Thinking Auditors भारत को दुनिया का cognitive partner बनाएंगे।",
        stats:[
          {n:"$280B", l:"India का current IT export — अगला wave cognitive consulting होगी"},
          {n:"5M+", l:"IT professionals भारत में — thinking audit skills से इनकी value 3-5x होगी"},
          {n:"2030", l:"तक Cognitive Consulting एक $50B+ global industry बन सकती है"}
        ],
        points:[
          {t:"Thinking Auditor क्या करेगा?", d:"Organizations की decision quality evaluate करना। Cognitive biases identify करना। Strategic thinking frameworks develop करना। AI-assisted decision systems design करना। यह consulting, education और corporate strategy के बीच का नया profession है।"},
          {t:"भारत के लिए क्यों perfect?", d:"भारत के पास है: large English-speaking educated workforce, IT sector का global trust, analytical traditions, और competitive cost structure। अगर thinking training add हो, तो भारत Cognitive Consulting का global leader बन सकता है।"},
          {t:"Foreign exchange का नया source", d:"अगर भारत बड़े पैमाने पर Thinking Auditors तैयार करे तो दुनिया को export हो सकते हैं: cognitive consulting, decision intelligence services, strategic thinking frameworks। IT के बाद का India यही है।"}
        ],
        response:"GITA वह institution है जो Thinking Auditors की पहली generation तैयार करेगा।",
        outcome:"Cognitive Consulting India का अगला $100B export sector बने.",
        sources:[{name:"NASSCOM India IT Exports FY2025", date:"2025", url:"https://nasscom.in/knowledge-center/publications/it-bpm-sector-india-strategic-review-2025"}]
      },
      en:{
        tag:"Why GITA · Chapter 07",
        title:"Thinking Auditors: India's New Export",
        hero:"After IT — what will be India's next great export? Cognitive Consulting.",
        desc:"In the 1990s, India took global leadership in IT services. Software engineers spread across the world. Today, that model is evolving. AI can handle basic coding. But a new profession is emerging that AI cannot perform: the Thinking Auditor — someone who audits organizational decision quality, identifies cognitive biases, and builds strategic thinking frameworks.",
        quote:"IT made India the world's back office — Thinking Auditors will make India the world's cognitive partner.",
        stats:[
          {n:"$280B", l:"India's current IT export — the next wave will be cognitive consulting"},
          {n:"5M+", l:"IT professionals in India — thinking audit skills will multiply their value 3-5x"},
          {n:"2030", l:"Cognitive Consulting could become a $50B+ global industry"}
        ],
        points:[
          {t:"What does a Thinking Auditor do?", d:"Evaluate an organization's decision quality. Identify cognitive biases. Develop strategic thinking frameworks. Design AI-assisted decision systems. This is a new profession at the intersection of consulting, education, and corporate strategy."},
          {t:"Why is India perfectly positioned?", d:"India has: a large English-speaking educated workforce, global trust from the IT sector, strong analytical traditions, and a competitive cost structure. Add thinking training — and India can become the global leader in Cognitive Consulting."},
          {t:"A new source of foreign exchange", d:"If India trains Thinking Auditors at scale, it can export to the world: cognitive consulting, decision intelligence services, strategic thinking frameworks. This is India after IT."}
        ],
        response:"GITA is the institution that will train the first generation of Thinking Auditors.",
        outcome:"Cognitive Consulting becomes India's next $100B export sector.",
        sources:[{name:"NASSCOM India IT Exports FY2025", date:"2025", url:"https://nasscom.in/knowledge-center/publications/it-bpm-sector-india-strategic-review-2025"}]
      }
    }
  },

  // ── CHAPTER 08 ─────────────────────────────────────────────────────────────
  {
    num:"08", lang:{
      hi:{
        tag:"Why GITA · Chapter 08",
        title:"भारत: Global Thinking Capital",
        hero:"140 करोड़ लोग, दुनिया की youngest population — क्या भारत दुनिया का Thinking Capital बन सकता है?",
        desc:"इतिहास में हर युग का एक global capital रहा है। Industrial युग में Britain। Technology युग में Silicon Valley। AI युग में — अगर भारत सही तैयारी करे — तो Thinking Capital भारत हो सकता है। यह सिर्फ ambition नहीं है। भारत के पास वो सब है जो चाहिए — सिवाय एक चीज़ के: thinking infrastructure।",
        quote:"दुनिया का सबसे बड़ा युवा दिमाग भारत के पास है। सवाल यह है कि क्या हम उसे सोचना सिखाएंगे?",
        stats:[
          {n:"65%", l:"भारत की population 35 साल से कम — दुनिया की youngest major economy"},
          {n:"900M+", l:"Internet users — digital infrastructure ready है"},
          {n:"2047", l:"Viksit Bharat का target — thinking economy के बिना यह अधूरा है"}
        ],
        points:[
          {t:"तीन assets जो सिर्फ भारत के पास हैं", d:"1. विशाल युवा आबादी जो अभी shape हो रही है। 2. तेज़ी से बढ़ती digital reach। 3. IT sector का global track record। इन तीनों को thinking capability से combine करो — result होगा एक unprecedented global intellectual force।"},
          {t:"Global Thinking Capital का मतलब", d:"दुनिया को मिलें: Thinking Auditors, Decision Strategists, Cognitive Architects, AI Thinking Specialists — सब भारत से। जैसे आज दुनिया की बड़ी companies के CTOs, CFOs, CEOs में Indians हैं — कल Cognitive Leaders भी Indians होंगे।"},
          {t:"यह 2047 का असली विकास है", d:"Viksit Bharat सिर्फ GDP numbers नहीं है। अगर भारत के नागरिक दुनिया के सबसे capable thinkers हों — तो economic development, innovation, और global leadership automatically follow करेगी।"}
        ],
        response:"GITA उस vision को institutional reality देता है। एक nation-level thinking infrastructure।",
        outcome:"2047 तक भारत दुनिया का Thinking Capital बने.",
        sources:[{name:"India Youth Population – UNFPA Data 2024", date:"2024", url:"https://www.unfpa.org/data/world-population/IN"},{name:"TRAI Annual Report 2025 – Internet users", date:"2025", url:"https://www.trai.gov.in/"}]
      },
      en:{
        tag:"Why GITA · Chapter 08",
        title:"India: Global Thinking Capital",
        hero:"1.4 billion people, the world's youngest population — can India become the world's Thinking Capital?",
        desc:"Every era has had a global capital. Britain in the Industrial Age. Silicon Valley in the Technology Age. In the AI Age — if India prepares correctly — the Thinking Capital could be India. This is not mere ambition. India has everything it needs — except one thing: thinking infrastructure.",
        quote:"India holds the world's largest reservoir of young minds. The question is whether we will teach them to think.",
        stats:[
          {n:"65%", l:"India's population under 35 — the world's youngest major economy"},
          {n:"900M+", l:"Internet users — digital infrastructure is ready"},
          {n:"2047", l:"Viksit Bharat target — incomplete without a thinking economy"}
        ],
        points:[
          {t:"Three assets only India possesses", d:"1. A massive young population that is still being shaped. 2. Rapidly expanding digital reach. 3. A global track record from the IT sector. Combine all three with thinking capability — and the result is an unprecedented global intellectual force."},
          {t:"What Global Thinking Capital means", d:"The world receives: Thinking Auditors, Decision Strategists, Cognitive Architects, AI Thinking Specialists — all from India. Just as Indians today occupy the roles of CTOs, CFOs, and CEOs at the world's largest companies — tomorrow, Cognitive Leaders will also be Indian."},
          {t:"This is the real development story of 2047", d:"Viksit Bharat is not just GDP numbers. If India's citizens become the world's most capable thinkers — economic development, innovation, and global leadership will automatically follow."}
        ],
        response:"GITA gives institutional reality to this vision. A nation-level thinking infrastructure.",
        outcome:"By 2047, India becomes the world's Thinking Capital.",
        sources:[{name:"India Youth Population – UNFPA Data 2024", date:"2024", url:"https://www.unfpa.org/data/world-population/IN"},{name:"TRAI Annual Report 2025 – Internet users", date:"2025", url:"https://www.trai.gov.in/"}]
      }
    }
  },

  // ── CHAPTER 09 — FOMO ──────────────────────────────────────────────────────
  {
    num:"09", lang:{
      hi:{
        tag:"Why GITA · Chapter 09",
        title:"जुड़ें या पीछे रह जाएँ",
        hero:"यह choice नहीं है — यह एक निर्णय है जो आपकी अगली 10 साल की trajectory तय करेगा",
        desc:"AI युग में दो तरह के लोग होंगे: जो thinking economy को shape करेंगे, और जो उसके consequences झेलेंगे। GITA से जुड़ने का मतलब सिर्फ एक course लेना नहीं है। यह एक positioning decision है — आप किस side पर रहना चाहते हैं?",
        quote:"जो लोग अभी thinking में invest करते हैं, वो 2030 में बाकी सबसे 10 साल आगे होंगे।",
        stats:[
          {n:"10 साल", l:"का advantage उन्हें मिलेगा जो अभी thinking skills develop करते हैं"},
          {n:"3-5x", l:"GITA-trained professionals की expected market value — industry projections"},
          {n:"∞", l:"उस opportunity का size — जो India पहली बार lead कर सकता है"}
        ],
        points:[
          {t:"✓ GITA से जुड़ने के फायदे", d:"GCS Certification — दुनिया का पहला thinking standard, आपकी cognitive quality का global proof। Thinking Audit skills — एक नया high-demand profession जो अभी सिर्फ आप सीख सकते हैं। Decision intelligence — हर field में competitive advantage। GITA network — India के future cognitive leaders के साथ। First-mover advantage — यह space अभी खाली है।"},
          {t:"✗ न जुड़ने की कीमत — जो आप नहीं देख रहे", d:"AI routine jobs replace करेगा — अभी नहीं दिख रहा, लेकिन 2027-28 तक clearly दिखेगा। GCC opportunity: cognitive workforce की demand बढ़ रही है, supply नहीं है — यह window 3-4 साल की है। Thinking Economy में 5 साल बाद बिना certification के entry impossible होगी। और सबसे बड़ा नुकसान: जो लोग अभी join करेंगे, वो 10 साल बाद आपके competitors नहीं — आपके bosses होंगे।"},
          {t:"Institutions और Government के लिए", d:"जो organizations अभी thinking infrastructure build करती हैं, वो future-proof हैं। जो नहीं करतीं, वो एक ऐसी workforce पर निर्भर रहेंगी जो AI-age demands meet नहीं कर सकती। यह competitive risk नहीं — यह existential risk है।"}
        ],
        response:"GITA का दरवाज़ा अभी खुला है। Free Thinking Audit से शुरू करें — कोई commitment नहीं, सिर्फ clarity।",
        outcome:"अभी जुड़ें — या 10 साल बाद पछताएँ.",
        sources:[{name:"NITI Aayog AI Jobs Report – Oct 2025", date:"Oct 2025", url:"https://niti.gov.in/sites/default/files/2025-10/Roadmap_for_Job_Creation_in_the_AI_Economy.pdf"}]
      },
      en:{
        tag:"Why GITA · Chapter 09",
        title:"Join or Be Left Behind",
        hero:"This is not a choice — it is a decision that will define your trajectory for the next 10 years",
        desc:"In the AI era, there will be two kinds of people: those who shape the thinking economy, and those who absorb its consequences. Joining GITA is not just taking a course. It is a positioning decision — which side do you want to be on?",
        quote:"Those who invest in thinking now will be 10 years ahead of everyone else by 2030.",
        stats:[
          {n:"10 years", l:"of advantage for those who develop thinking skills now"},
          {n:"3-5x", l:"Expected market value of GITA-trained professionals — industry projections"},
          {n:"∞", l:"The size of the opportunity India can lead for the first time"}
        ],
        points:[
          {t:"✓ The benefits of joining GITA", d:"GCS Certification — the world's first thinking standard, a global proof of your cognitive quality. Thinking Audit skills — a new high-demand profession you can learn right now. Decision intelligence — competitive advantage in every field. GITA network — with India's future cognitive leaders. First-mover advantage — this space is still open."},
          {t:"✗ The cost of not joining — what you're not seeing", d:"AI will replace routine jobs — not visibly yet, but by 2027-28 it will be unmistakable. The GCC opportunity: demand for cognitive workforce is rising, supply is not — this window is 3-4 years wide. In 5 years, entry into the Thinking Economy without certification will be impossible. And the greatest cost: the people who join now will not be your competitors in 10 years — they will be your bosses."},
          {t:"For institutions and government", d:"Organizations that build thinking infrastructure now are future-proof. Those that do not will remain dependent on a workforce that cannot meet AI-age demands. This is not competitive risk — it is existential risk."}
        ],
        response:"GITA's door is open right now. Start with the Free Thinking Audit — no commitment, just clarity.",
        outcome:"Join now — or regret it in 10 years.",
        sources:[{name:"NITI Aayog AI Jobs Report – Oct 2025", date:"Oct 2025", url:"https://niti.gov.in/sites/default/files/2025-10/Roadmap_for_Job_Creation_in_the_AI_Economy.pdf"}]
      }
    }
  }
];



window._wgLang = 'hi';

function wgoSetLang(lang) {
  window._wgLang = lang;
  // Toggle button styles
  const hi = document.getElementById('wgo-btn-hi');
  const en = document.getElementById('wgo-btn-en');
  if (hi && en) {
    if (lang === 'hi') {
      hi.style.background = '#C9A84C'; hi.style.color = '#0A0E1A';
      en.style.background = 'transparent'; en.style.color = 'rgba(201,168,76,0.7)';
    } else {
      en.style.background = '#C9A84C'; en.style.color = '#0A0E1A';
      hi.style.background = 'transparent'; hi.style.color = 'rgba(201,168,76,0.7)';
    }
  }
  // Toggle all wgo-hi / wgo-en elements
  document.querySelectorAll('.wgo-hi').forEach(el => el.style.display = lang === 'hi' ? '' : 'none');
  document.querySelectorAll('.wgo-en').forEach(el => el.style.display = lang === 'en' ? '' : 'none');
  // Update overlay heading
  const h = document.getElementById('wgo-heading-text');
  if (h) h.textContent = lang === 'hi' ? 'भारत को GITA क्यों चाहिए' : 'Why India Needs GITA';
  // Re-render current chapter if wg-ch-overlay is open
  const wgov = document.getElementById('wg-ch-overlay');
  if (wgov && wgov.style.display !== 'none') {
    renderWgChapter(currentWgCh || 1);
  }
}

let currentWgCh = 1;

function openWgChapter(n) {
  // Force close ALL possible overlays + reset scroll
  ['whyGitaOverlay','school-board-overlay','td-overlay','tpo-pillar-overlay',
   'tf-article-overlay','mou-inquiry-overlay','lcs-overlay','serves-overlay',
   'serves-detail-overlay','vmOverlay','contactOverlay'].forEach(id => {
    const o = document.getElementById(id);
    if (o) o.style.display = 'none';
  });
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
  currentWgCh = n;
  renderWgChapter(n);
  const el = document.getElementById('wg-ch-overlay');
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}

function closeWgChapter() {
  document.getElementById('wg-ch-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function wgChNav(dir) {
  const next = currentWgCh + dir;
  if (next < 1 || next > 9) return;
  currentWgCh = next;
  renderWgChapter(next);
  document.getElementById('wg-ch-overlay').scrollTop = 0;
}

function renderWgChapter(n) {
  const chObj = wgChapters[n-1];
  if (!chObj) return;
  const lang = window._wgLang || 'hi';
  const ch = chObj.lang[lang];
  if (!ch) return;

  // Update header
  const tagEl = document.getElementById('wg-ch-tag');
  const titleEl = document.getElementById('wg-ch-title');
  if (tagEl) tagEl.textContent = ch.tag;
  if (titleEl) titleEl.textContent = ch.title;

  // Stats HTML
  const statsHtml = ch.stats && ch.stats.length ? `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.8rem;margin:1.5rem 0;">
      ${ch.stats.map(s => `
        <div style="background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);padding:1rem;text-align:center;">
          <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;line-height:1;">${s.n}</div>
          <div style="font-size:0.7rem;color:#8A97B8;margin-top:0.4rem;line-height:1.5;">${s.l}</div>
        </div>`).join('')}
    </div>` : '';

  // Points HTML
  const pointsHtml = ch.points && ch.points.length ? `
    <div style="margin:1.5rem 0;">
      ${ch.points.map((p,i) => `
        <div style="display:flex;gap:1rem;margin-bottom:1.2rem;padding-bottom:1.2rem;border-bottom:1px solid rgba(255,255,255,0.05);">
          <div style="flex-shrink:0;width:28px;height:28px;background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.25);display:flex;align-items:center;justify-content:center;font-size:0.7rem;color:#C9A84C;font-weight:700;">${String(i+1).padStart(2,'0')}</div>
          <div>
            <div style="font-size:0.88rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">${p.t}</div>
            <div style="font-size:0.8rem;color:#8A97B8;line-height:1.75;">${p.d}</div>
          </div>
        </div>`).join('')}
    </div>` : '';

  // Chapter 09 FOMO special styling
  const isFomo = n === 9;
  const bodyBg = isFomo ? 'background:linear-gradient(180deg,rgba(201,168,76,0.04) 0%,transparent 40%);' : '';

  // Update progress dots
  document.querySelectorAll('.wg-dot').forEach(d => {
    const dn = parseInt(d.getAttribute('data-n'));
    d.style.background = dn === n ? '#C9A84C' : 'rgba(201,168,76,0.2)';
    d.style.width = dn === n ? '8px' : '6px';
    d.style.height = dn === n ? '8px' : '6px';
  });

  document.getElementById('wg-ch-body').innerHTML = `
    <div style="${bodyBg}padding-top:0.5rem;">
      <div style="font-size:0.58rem;letter-spacing:0.2em;color:rgba(201,168,76,0.6);text-transform:uppercase;margin-bottom:0.5rem;">Chapter ${chObj.num} of 09</div>
      <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3.2vw,2.2rem);font-weight:300;color:#FFFFFF;line-height:1.2;margin-bottom:1rem;">${ch.hero}</h1>
      <p style="font-size:0.88rem;color:#D4DFF0;line-height:1.9;margin-bottom:1.2rem;max-width:720px;">${ch.desc}</p>
      <div style="font-family:'Cormorant Garamond',serif;font-size:1.05rem;font-style:italic;color:#C9A84C;border-left:2px solid #C9A84C;padding-left:1.2rem;margin-bottom:1.5rem;line-height:1.65;">"${ch.quote}"</div>
      ${statsHtml}
      ${pointsHtml}
      <div style="background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);padding:1.4rem;margin-top:0.5rem;border-radius:2px;">
        <div style="font-size:0.6rem;letter-spacing:0.15em;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">GITA का जवाब</div>
        <p style="font-size:0.85rem;color:#FFFFFF;line-height:1.78;margin:0;">${ch.response}</p>
      </div>
      <div style="margin-top:1.2rem;padding:0.9rem 1.2rem;background:rgba(255,255,255,0.02);border-left:3px solid #C9A84C;">
        <span style="font-size:0.65rem;letter-spacing:0.15em;color:#C9A84C;text-transform:uppercase;">OUTCOME → </span>
        <span style="font-size:0.85rem;color:#F4F0E8;font-weight:600;">${ch.outcome}</span>
      </div>
      ${ch.sources && ch.sources.length ? `
      <div style="margin-top:1.5rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);">
        <div style="font-size:0.58rem;letter-spacing:0.15em;color:rgba(201,168,76,0.6);text-transform:uppercase;margin-bottom:0.6rem;">Sources & References</div>
        ${ch.sources.map(s => `<div style="display:flex;align-items:flex-start;gap:0.5rem;margin-bottom:0.4rem;">
          <span style="color:rgba(201,168,76,0.4);font-size:0.7rem;flex-shrink:0;margin-top:0.1rem;">↗</span>
          <div><a href="${s.url}" target="_blank" rel="noopener" style="font-size:0.72rem;color:#7B9ED9;text-decoration:none;border-bottom:1px solid rgba(123,158,217,0.2);">${s.name}</a>
          <span style="font-size:0.65rem;color:#8A97B8;margin-left:0.4rem;">${s.date}</span></div>
        </div>`).join('')}
      </div>` : ''}
      <div style="text-align:center;margin-top:2rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,0.06);">
        <button onclick="openAudit();closeWgChapter()" style="background:#C9A84C;color:#0A0E1A;border:none;padding:0.85rem 2rem;font-size:0.85rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;margin:0.3rem;">🧠 Free Thinking Audit →</button>
        <button onclick="closeWgChapter()" style="background:transparent;border:1px solid rgba(255,255,255,0.15);color:#D4DFF0;padding:0.85rem 1.4rem;font-size:0.85rem;cursor:pointer;margin:0.3rem;">← वापस जाएँ</button>
      </div>
    </div>`;
}

function closeTpoPillar() {
  document.getElementById('tpo-pillar-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function tpoPillarNav(dir) {
  const next = currentTpoPillar + dir;
  if (next < 0 || next > 5) return;
  currentTpoPillar = next;
  renderTpoPillar(next);
  document.getElementById('tpo-pillar-overlay').scrollTop = 0;
}

function renderTpoPillar(n) {
  const p = tpoPillars[n];
  document.getElementById('tpo-p-tag').textContent = p.tag;
  document.getElementById('tpo-p-title').textContent = p.abbr + ' — ' + p.title;
  document.getElementById('tpo-p-prev').style.opacity = n === 0 ? '0.3' : '1';
  document.getElementById('tpo-p-next').style.opacity = n === 5 ? '0.3' : '1';

  const pointsHtml = p.points.map(pt => `
    <div style="display:flex;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid rgba(232,200,122,0.3);margin-bottom:0.5rem;">
      <div style="flex:1;">
        <div style="font-size:0.88rem;color:#FFFFFF;margin-bottom:0.3rem;font-weight:600;">${pt.title}</div>
        <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;">${pt.desc}</div>
      </div>
    </div>`).join('');

  document.getElementById('tpo-p-body').innerHTML = `
    <div style="font-size:0.6rem;letter-spacing:0.2em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">Pillar ${p.num} of 06 — ${p.abbr}</div>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3.5vw,2.4rem);font-weight:300;color:#FFFFFF;line-height:1.15;margin-bottom:1rem;">${p.hero}</h1>
    <p style="font-size:0.88rem;color:#D4DFF0;line-height:1.9;margin-bottom:1.5rem;max-width:700px;">${p.desc}</p>
    <div style="font-family:'Cormorant Garamond',serif;font-size:1.05rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin-bottom:2rem;line-height:1.65;">${p.quote}</div>

    <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:1rem;">4 Core Components</div>
    ${pointsHtml}

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:2rem;">
      <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
        <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">How It Is Trained</div>
        <p style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">${p.how}</p>
      </div>
      <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
        <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">Measurable Outcome</div>
        <p style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">${p.outcome}</p>
        <div style="margin-top:0.8rem;font-size:0.72rem;color:#E8C87A;">GCS Dimensions: ${p.gcs}</div>
      </div>
    </div>

    <div style="text-align:center;margin-top:2.5rem;padding-top:2rem;border-top:1px solid rgba(255,255,255,0.08);">
      <button onclick="openAcademyOverlay('programs');closeTpoPillar()" style="background:#E8C87A;color:#0D1F3C;border:none;padding:0.9rem 2.2rem;font-size:0.85rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;margin:0.3rem;">View TPO Programs →</button>
      <button onclick="closeTpoPillar()" style="background:transparent;border:1px solid rgba(255,255,255,0.15);color:#D4DFF0;padding:0.9rem 1.5rem;font-size:0.85rem;cursor:pointer;margin:0.3rem;">← Back to TPO</button>
    </div>
  `;
}

/* --- chunk --- */

const tfArticles = [
  {
    num:"01",
    title:"What Is Thinking?",
    subtitle:"The question everyone skips — and why answering it changes everything",
    body:`
<p style="font-size:0.95rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.4rem;">Most people have never seriously asked themselves this question. They think constantly — every waking moment, and in some sense even while asleep — but the activity itself remains unexamined. This is a profound oversight. You cannot improve what you do not understand.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Common Misconception</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Most people conflate thinking with the experience of having thoughts. They are not the same thing. Thoughts arrive — as images, words, feelings, memories — largely without invitation. Thinking is something different: it is the deliberate process of working with thoughts to reach understanding, make decisions, solve problems, or generate ideas.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">A thought is raw material. Thinking is what you do with it.</p>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin:1.8rem 0;line-height:1.65;">"A thought arrives. Thinking begins when you decide what to do with it."</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">A Working Definition</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Thinking is the cognitive process of purposefully engaging with information, experience, or ideas in order to reach a conclusion, generate a possibility, or understand a situation more deeply.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Three elements of this definition matter. First, it is purposeful — thinking has direction. Second, it is a process — it unfolds through steps, not in a single moment. Third, it is active engagement — not passive reception.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Four Modes of Thinking</h2>
<div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.5rem;">
  <div style="padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid rgba(232,200,122,0.3);">
    <div style="font-size:0.88rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">Analytical Thinking</div>
    <div style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">Breaking things down. Examining components, identifying relationships, evaluating evidence. The thinking of the scientist, the auditor, the diagnostician.</div>
  </div>
  <div style="padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid rgba(232,200,122,0.3);">
    <div style="font-size:0.88rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">Creative Thinking</div>
    <div style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">Building things up. Generating possibilities, making novel connections, imagining what does not yet exist. The thinking of the inventor, the entrepreneur, the artist.</div>
  </div>
  <div style="padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid rgba(232,200,122,0.3);">
    <div style="font-size:0.88rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">Critical Thinking</div>
    <div style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">Evaluating quality. Judging the validity of claims, reasoning, and evidence. The thinking of the philosopher, the judge, the editor.</div>
  </div>
  <div style="padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid rgba(232,200,122,0.3);">
    <div style="font-size:0.88rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">Systemic Thinking</div>
    <div style="font-size:0.82rem;color:#D4DFF0;line-height:1.7;">Seeing wholes. Understanding how parts interact, how systems behave, how changes ripple. The thinking of the strategist, the ecologist, the architect.</div>
  </div>
</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">Why This Definition Matters</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">When you understand that thinking is a skill — not a fixed trait, not a reflection of intelligence, not something that just happens — you realize it can be trained. It can be measured. It can be improved systematically.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">This is the entire premise of GITA. Not that some people think well and others do not. But that thinking quality is variable, developable, and — with the right framework — transformable.</p>

<div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1.5rem;margin-top:2rem;">
  <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">The GITA Implication</div>
  <p style="font-size:0.88rem;color:#FFFFFF;line-height:1.78;">The Global Cognitive Standard (GCS) measures not what you know, but how you think — across seven distinct dimensions. Because thinking is a skill, it can be measured. Because it can be measured, it can be deliberately developed. This is what GITA exists to do.</p>
</div>`
  },
  {
    num:"02",
    title:"How the Brain Actually Thinks",
    subtitle:"What neuroscience and cognitive science reveal — in language you can use",
    body:`
<p style="font-size:0.95rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.4rem;">The brain is the most complex object in the known universe. Three pounds of tissue containing approximately 86 billion neurons, forming around 100 trillion connections. Understanding how this extraordinary structure produces thought is not merely academic — it is the foundation of understanding why your thinking works the way it does, and how to make it work better.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">Two Systems — One Mind</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The most important discovery in cognitive science in the last fifty years is deceptively simple: you have two thinking systems, and they work very differently.</p>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
  <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
    <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.5rem;">System 1 — Fast</div>
    <div style="font-size:0.85rem;color:#FFFFFF;margin-bottom:0.5rem;">Automatic, Intuitive, Effortless</div>
    <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;">Operates constantly. Pattern recognition, emotional responses, habitual actions. Processes 11 million bits of information per second. Cannot be turned off. Responsible for approximately 95% of all decisions.</div>
  </div>
  <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
    <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.5rem;">System 2 — Slow</div>
    <div style="font-size:0.85rem;color:#FFFFFF;margin-bottom:0.5rem;">Deliberate, Analytical, Effortful</div>
    <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;">Engages on demand. Logical reasoning, complex calculation, careful deliberation. Processes 40 bits per second. Tires easily. Responsible for the decisions we call thoughtful — but far less active than we believe.</div>
  </div>
</div>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin:1.8rem 0;line-height:1.65;">"Most of what we call thinking is System 1 wearing the costume of System 2. We feel deliberate. We are not."</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Energy Problem</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The brain consumes approximately 20% of the body's energy despite being only 2% of its mass. Deliberate thinking is metabolically expensive. This is why the brain defaults to System 1 wherever possible — not laziness, but energy conservation.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The practical implication is critical: the quality of your deliberate thinking (System 2) degrades throughout the day as cognitive resources are depleted. This is not a character flaw — it is neurobiology. Managing when and how you engage System 2 is one of the most important thinking skills you can develop.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">Working Memory — The Bottleneck</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">All deliberate thinking happens in working memory — the mental workspace where information is held and manipulated. Its capacity is severely limited: most humans can hold 4 to 7 items at once. When working memory overloads, thinking quality collapses.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">This is why complex problems feel hard — not because you lack intelligence, but because you are trying to hold too much in a workspace designed for less. The thinking skills of chunking, structured frameworks, and cognitive load management are responses to this fundamental constraint.</p>

<div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1.5rem;margin-top:2rem;">
  <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">The GITA Implication</div>
  <p style="font-size:0.88rem;color:#FFFFFF;line-height:1.78;">TPO's Cognitive Load Management pillar is a direct response to these neurological realities. When you understand the brain's architecture, you stop blaming yourself for thinking limitations — and start designing around them.</p>
</div>`
  },
  {
    num:"03",
    title:"Why Most People Think Small",
    subtitle:"The forces that quietly shrink human thinking — and why almost no one notices",
    body:`
<p style="font-size:0.95rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.4rem;">Thinking small is not a choice. It is the default output of a mind shaped by forces most people never examine — social conditioning, cognitive shortcuts, institutional training, and the fundamental human preference for safety over expansion. Understanding these forces is the first step toward escaping them.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Availability Trap</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The mind thinks within the boundaries of what it can easily imagine. And what it can easily imagine is largely determined by what it has already encountered. This creates a self-reinforcing cycle: limited exposure produces limited imagination, which produces limited thinking, which produces limited outcomes — which become the evidence that limited thinking is all that is possible.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Most people never leave this loop — not because they cannot, but because they never realize they are in it.</p>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin:1.8rem 0;line-height:1.65;">"You cannot think beyond the boundaries of what you can imagine. And imagination is limited by what you have been exposed to."</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Social Ceiling</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Humans are deeply social creatures. The thinking that is acceptable, rewarded, and recognized in any social group quickly becomes the thinking that individuals produce. Groups create cognitive ceilings — and members rarely notice, because everyone around them is operating within the same ceiling.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">In organizations, this manifests as groupthink. In industries, as sector-wide blind spots. In societies, as collectively unexamined assumptions about what is possible.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">Education That Trains Compliance</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Most formal education systems reward the ability to produce correct answers to known questions. This trains a fundamentally limited form of thinking — one that depends on having a question to respond to, and a body of knowledge to draw from.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The real world mostly presents unknown questions, ambiguous information, and situations where no textbook answer exists. The student trained only for exams enters this world cognitively underprepared — and rarely understands why.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Comfort of the Familiar Frame</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The brain is a prediction machine. It is constantly building models of the world and using them to generate expectations. Familiar thinking feels effortless because it fits existing models. New thinking — genuinely new, not just recombined familiar — requires building new models. This is metabolically expensive and cognitively uncomfortable.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The result: most people unconsciously gravitate toward thinking that fits what they already believe. Not because they are unintelligent — but because their brain is doing exactly what brains are designed to do.</p>

<div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1.5rem;margin-top:2rem;">
  <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">The GITA Implication</div>
  <p style="font-size:0.88rem;color:#FFFFFF;line-height:1.78;">The GCS measures cognitive range — not just depth within a familiar domain, but the ability to think across domains, challenge familiar frames, and generate genuinely new possibilities. Expanding this range is the work of TPO's Ideation Velocity and Systemic Thinking modules.</p>
</div>`
  },
  {
    num:"04",
    title:"Why We Fear Big and New Thinking",
    subtitle:"Fear of original thought is real, common, and deeply misunderstood",
    body:`
<p style="font-size:0.95rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.4rem;">There is a particular anxiety that accompanies genuinely new thinking — a discomfort so familiar that most people mistake it for evidence that the idea is wrong, rather than evidence that it is genuinely new. Understanding this fear is not a self-help exercise. It is a cognitive skill — one of the most important you can develop.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Identity Threat</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">New thinking threatens the existing self. When you think in genuinely new ways, you implicitly challenge the validity of your previous thinking — which is deeply connected to your sense of identity, competence, and worth. This is why new ideas often feel dangerous before they feel exciting.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The person who has built their professional identity on a particular set of beliefs, frameworks, and approaches has the most to lose — psychologically — from thinking that challenges those foundations. Expertise, paradoxically, becomes a barrier to original thinking.</p>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin:1.8rem 0;line-height:1.65;">"The discomfort of a new idea is not evidence that it is wrong. It is often evidence that it is genuinely new."</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Social Risk</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Humans evolved in small groups where social rejection was a survival threat. The neural circuitry that processes social exclusion overlaps significantly with the circuitry that processes physical pain. This means that the prospect of having an idea rejected — particularly a big, original one — activates a genuine threat response.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Most people are not consciously aware of this. They experience it as mild anxiety, a reluctance to share, a tendency to pre-emptively soften or hedge their ideas — or to simply not develop them beyond the private, unshared stage.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Failure Asymmetry</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Big thinking carries big exposure. A small idea that fails is easily forgotten. A large, original idea that fails is remembered — by the thinker and often by their community. The asymmetry between the visibility of failure and the visibility of the unexpressed potential in the unrealized idea creates a systematic bias against ambitious thinking.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The cost of not thinking big is invisible. The cost of thinking big and failing is visible. This asymmetry quietly shapes what people allow themselves to think — and what they do not.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The Way Through</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The exit from this fear is not courage, motivation, or mindset work. It is cognitive training — specifically, the development of psychological safety at the level of the individual thinker. When you can observe the fear of a new idea without being controlled by it — when you can distinguish between the discomfort of novelty and the discomfort of genuine error — you have developed one of the rarest cognitive capabilities there is.</p>

<div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1.5rem;margin-top:2rem;">
  <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">The GITA Implication</div>
  <p style="font-size:0.88rem;color:#FFFFFF;line-height:1.78;">TPO's Meta-Cognitive Monitor pillar develops exactly this capability — the ability to observe your own thinking, including its fears, without being captured by them. It is the cognitive foundation of intellectual courage.</p>
</div>`
  },
  {
    num:"05",
    title:"Thinking vs Intelligence — सोच ही बुद्धि की Driver है",
    subtitle:"The world is working on AI and skills. We are working on their driver.",
    body:`
<p style="font-size:0.95rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.4rem;">There is a confusion at the heart of how the world develops human potential. It is a confusion between the hardware and the software — between the raw capacity of the mind and what actually runs it. This confusion has shaped education systems, hiring practices, leadership selection, and the entire architecture of how organizations develop people. And it is wrong.</p>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">What Intelligence Actually Is</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Intelligence — in its most defensible definition — is the capacity for learning, reasoning, and adapting to new situations. It is largely determined by genetics, early environment, and neurological development. It is relatively stable across adulthood. You can improve it at the margins, but you cannot fundamentally transform it.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Intelligence is the hardware. Impressive hardware enables impressive performance. But hardware without software does nothing useful.</p>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-style:italic;color:#E8C87A;border-left:2px solid #E8C87A;padding-left:1.2rem;margin:1.8rem 0;line-height:1.65;">"सोच ही बुद्धि की driver है — Thinking is the driver of intelligence. Intelligence without thinking quality is a powerful engine with no steering."</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">What Thinking Quality Actually Determines</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Two people with identical intelligence can produce dramatically different outcomes — depending on their thinking quality. Thinking quality determines how intelligence is directed, how information is processed, how decisions are structured, how ideas are generated, and how errors are caught and corrected.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">History is full of highly intelligent people who thought poorly — whose intelligence served their biases, rationalized their preferences, and amplified their errors. And it is full of people of ordinary intelligence who thought extraordinarily well — who produced disproportionate outcomes through the quality of their cognitive process.</p>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
  <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
    <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.5rem;">Intelligence (Hardware)</div>
    <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;">Largely fixed. Genetic and developmental. Measured by IQ. Enables processing speed and capacity. Cannot be substantially changed in adulthood.</div>
  </div>
  <div style="background:rgba(232,200,122,0.04);border:1px solid rgba(232,200,122,0.15);padding:1.3rem;">
    <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.5rem;">Thinking Quality (Software)</div>
    <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;">Highly trainable. Cognitive and behavioral. Measured by GCS. Determines how intelligence is applied. Can be dramatically improved at any age.</div>
  </div>
</div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">The World Is Optimizing for the Wrong Thing</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">Education systems screen for intelligence. Hiring processes test for knowledge and skills. AI development focuses on processing power and data. The implicit assumption is that if you have enough intelligence, knowledge, and tools — good outcomes follow automatically.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">They do not. Between intelligence and outcome sits the thinking that directs intelligence toward the right problems, applies knowledge with judgment, and uses tools with genuine cognitive ownership. This layer is almost entirely ignored — in education, in hiring, in leadership development, and in AI strategy.</p>

<div style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;font-style:italic;color:#FFFFFF;text-align:center;padding:2rem;background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);margin:2rem 0;line-height:1.7;">"The world is working on AI and skills.<br>We are working on their driver."<br><span style="font-size:0.75rem;color:#E8C87A;letter-spacing:0.1em;font-style:normal;">— GITA</span></div>

<h2 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#FFFFFF;font-weight:300;margin:2rem 0 0.8rem;">Why This Is GITA's Core Claim</h2>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">GITA was built on this insight. Not that intelligence does not matter — it does. Not that skills do not matter — they do. But that the thinking quality which directs both is the primary determinant of what those assets produce.</p>
<p style="font-size:0.9rem;color:#D4DFF0;line-height:1.95;margin-bottom:1.2rem;">The GCS measures thinking quality across seven dimensions — the software, not the hardware. The TPO framework develops it systematically. The result is not smarter people — it is people whose intelligence, finally, is properly driven.</p>

<div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1.5rem;margin-top:2rem;">
  <div style="font-size:0.62rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">The GITA Position</div>
  <p style="font-size:0.88rem;color:#FFFFFF;line-height:1.78;">In a world racing to build better AI, more skilled workforces, and smarter systems — GITA is working on the one layer that determines how well all of it is used. Thinking quality is not a soft skill. It is the master skill. And it is the most underdeveloped asset in every organization, institution, and individual on the planet.</p>
</div>`
  }
];

let currentTfArticle = 0;

function openTfArticle(n) {
  currentTfArticle = n;
  renderTfArticle(n);
  const el = document.getElementById('tf-article-overlay');
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}

function closeTfArticle() {
  document.getElementById('tf-article-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function tfArticleNav(dir) {
  const next = currentTfArticle + dir;
  if (next < 0 || next > 4) return;
  currentTfArticle = next;
  renderTfArticle(next);
  document.getElementById('tf-article-overlay').scrollTop = 0;
}

function renderTfArticle(n) {
  const a = tfArticles[n];
  document.getElementById('tf-art-tag').textContent = 'Academy · Thinking Fundamentals · Article ' + a.num;
  document.getElementById('tf-art-title').textContent = a.title;
  document.getElementById('tf-art-prev').style.opacity = n === 0 ? '0.3' : '1';
  document.getElementById('tf-art-next').style.opacity = n === 4 ? '0.3' : '1';
  document.getElementById('tf-art-body').innerHTML = `
    <div style="font-size:0.6rem;letter-spacing:0.2em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.6rem;">Article ${a.num} of 05</div>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.6rem,3.5vw,2.5rem);font-weight:300;color:#FFFFFF;line-height:1.15;margin-bottom:0.6rem;">${a.title}</h1>
    <p style="font-size:0.82rem;color:#E8C87A;letter-spacing:0.03em;margin-bottom:2rem;font-style:italic;">${a.subtitle}</p>
    ${a.body}
    <div style="text-align:center;margin-top:3rem;padding-top:2rem;border-top:1px solid rgba(255,255,255,0.08);">
      <button onclick="openAudit();closeTfArticle()" style="background:#E8C87A;color:#0D1F3C;border:none;padding:0.9rem 2.2rem;font-size:0.85rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;margin:0.3rem;">Start Free Thinking Audit →</button>
      <button onclick="closeTfArticle()" style="background:transparent;border:1px solid rgba(255,255,255,0.15);color:#D4DFF0;padding:0.9rem 1.5rem;font-size:0.85rem;cursor:pointer;margin:0.3rem;">← Back</button>
    </div>
  `;
}

/* --- chunk --- */

function openMouOverlay(type) {
  const typeMap = {
    school: 'Schools K-12',
    college: 'Academic Colleges',
    technical: 'Technical Institutions',
    professional: 'Professional Colleges'
  };
  document.getElementById('mou-overlay-title').textContent = 'Partnership MOU & Inquiry — ' + (typeMap[type] || 'Educational Institutions');
  const sel = document.getElementById('mou-type');
  if (type && sel) sel.value = type;
  document.getElementById('mou-form').style.display = 'flex';
  document.getElementById('mou-success').style.display = 'none';
  const el = document.getElementById('mou-inquiry-overlay');
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}

function closeMouOverlay() {
  document.getElementById('mou-inquiry-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function submitMouInquiry() {
  const name = document.getElementById('mou-name').value.trim();
  const institution = document.getElementById('mou-institution').value.trim();
  const phone = document.getElementById('mou-phone').value.trim();
  const email = document.getElementById('mou-email').value.trim();
  const errEl = document.getElementById('mou-form-error');

  if (!name || !institution || !phone || !email) {
    errEl.style.display = 'block';
    errEl.textContent = 'Please fill in all required fields (Name, Institution, Phone, Email).';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEl.style.display = 'block';
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }
  errEl.style.display = 'none';
  document.getElementById('mou-form').style.display = 'none';
  document.getElementById('mou-success').style.display = 'block';
}

/* --- chunk --- */

const servesData = [

  // ── INDIVIDUALS ──
  {
    id: "professionals",
    tag: "Who GITA Serves · Individuals",
    icon: "🧠",
    title: "Professionals & Executives",
    subtitle: "GCS Certification as a Career Credential",
    desc: "In a world where degrees are commodities and skills are automatable, thinking quality is the last genuine differentiator. GITA certifies it — with a score, a credential, and a development path.",
    quote: "Everyone claims to be a strategic thinker. GCS proves it.",
    problem: [
      { h: "The Credential Gap", b: "MBAs, certifications, years of experience — all describe inputs. None measure thinking quality, the actual output that determines career success." },
      { h: "AI Displacement Risk", b: "AI is automating the technical. What remains distinctly human — judgment, creativity, ethical reasoning — is exactly what GCS measures and TPO builds." },
      { h: "Invisible Ceiling", b: "Most professionals hit a ceiling they cannot name. It is rarely a skill problem. Almost always, it is a thinking quality problem." }
    ],
    offers: [
      { n: "Free Thinking Audit", d: "20-minute baseline GCS assessment across 7 cognitive dimensions. Personalized report. No commitment." },
      { n: "GCS Certification", d: "Standardized cognitive credential. Shareable on LinkedIn. Recognized by GITA partner organizations globally." },
      { n: "TPO Program", d: "6-pillar, structured cognitive development program. 12-week. Measurable GCS improvement tracked." },
      { n: "Executive Cognitive Review", d: "1:1 deep-dive cognitive assessment for CXOs and senior leaders. Confidential. Comprehensive." }
    ],
    outcomes: ["Verified thinking quality score", "Career-differentiating credential", "Measurable cognitive improvement in 12 weeks", "LinkedIn-shareable GCS badge"],
    cta: "Start Free Audit",
    ctaFn: "openAudit()"
  },

  {
    id: "students",
    tag: "Who GITA Serves · Individuals",
    icon: "🎓",
    title: "Students",
    subtitle: "Build Cognitive Capital Before Your First Interview",
    desc: "Every graduate has a degree. Most have skills. Almost none have verified thinking quality. GCS certification gives students a credential that genuinely stands out — before they enter the workforce.",
    quote: "The student who thinks well will always outperform the student who merely knows more.",
    problem: [
      { h: "The Degree Commodity Problem", b: "Thousands of students graduate with identical degrees each year. Skills courses add volume, not differentiation. Thinking quality — measured and certified — is what actually separates." },
      { h: "Interview Unpreparedness", b: "Academic education tests knowledge recall. Interviews, placements and real work require judgment, creativity and reasoning under uncertainty — none of which education formally develops." },
      { h: "The First-Job Trap", b: "Without a cognitive credential, students compete only on marks and college name. GCS changes that equation — adding a verifiable thinking quality layer." }
    ],
    offers: [
      { n: "Free Student GCS Audit", d: "Free baseline thinking assessment. Instant report. Available to any student regardless of college or stream." },
      { n: "Student GCS Certification", d: "Affordable student pricing. Full GCS certification with detailed 7-dimension breakdown. Shareable credential." },
      { n: "TPO Student Program", d: "Structured 8-week thinking development program designed around student realities — time, budget, and learning style." },
      { n: "Campus Ambassador Program", d: "Become GITA's representative at your institution. Leadership experience + certification + network." }
    ],
    outcomes: ["Pre-employment cognitive credential", "7-dimension GCS score and report", "Placement interview edge", "Merit scholarships available for top scorers"],
    cta: "Start Free Audit",
    ctaFn: "openAudit()"
  },

  {
    id: "coaches",
    tag: "Who GITA Serves · Individuals",
    icon: "🧘",
    title: "Coaches & Consultants",
    subtitle: "License the World's First Thinking Framework",
    desc: "Life coaches, executive coaches, management consultants — all work with thinking. GITA gives you the world's first standardized framework to measure, develop and certify it. Add GCS to your practice.",
    quote: "Stop working on what people think about. Start working on how they think.",
    problem: [
      { h: "The Measurement Gap", b: "Coaching produces transformation — but measuring it is subjective. GCS gives coaches a standardized before-and-after cognitive metric that clients, sponsors and organizations can trust." },
      { h: "Commoditized Coaching Market", b: "The coaching industry is saturated. GITA certification — GITA Certified Thinking Coach — is a genuine, defensible differentiator in a crowded market." },
      { h: "No Cognitive Framework", b: "Most coaches use proprietary frameworks they invented. GITA offers a globally standardized, research-backed cognitive framework — ready to license and use." }
    ],
    offers: [
      { n: "GITA Practitioner Certification", d: "Become a licensed GITA practitioner. Use GCS assessments with clients. Issue GITA-backed cognitive reports." },
      { n: "Certified Thinking Coach", d: "Advanced credential. Full TPO delivery license. Ability to run GITA-certified cohort programs independently." },
      { n: "White-Label Audit Access", d: "Run GITA audits under your own brand. GITA framework, your practice name, your client relationship." },
      { n: "Practice Development Support", d: "Marketing materials, client pitch decks, proposal templates. GITA helps you sell cognitive coaching to organizations." }
    ],
    outcomes: ["Licensed GITA Practitioner credential", "GCS audit access for clients", "Independent TPO delivery license", "Revenue expansion through organizational contracts"],
    cta: "Explore Practitioner License",
    ctaFn: "openContact()"
  },

  // ── SCHOOLS ──
  {
    id: "cbse-icse",
    tag: "Who GITA Serves · Schools K-12",
    icon: "📚",
    title: "CBSE & ICSE Schools",
    subtitle: "TPO Junior — Board-Compatible Thinking Education",
    desc: "India के CBSE और ICSE schools में पढ़ने वाले students excellent answers देते हैं — लेकिन right questions पूछना नहीं जानते। TPO Junior यही बदलता है। बिना extra burden के, existing curriculum में thinking integrate होती है।",
    quote: "Rote learning creates students who can answer questions. Thinking education creates students who can ask the right ones.",
    problem: [
      { h: "क्यों — The Core Problem", b: "CBSE/ICSE boards knowledge delivery में world-class हैं। लेकिन कोई भी board यह नहीं सिखाता कि knowledge को कैसे process करें, evaluate करें, और apply करें। Students marks लाते हैं — लेकिन real-world decisions में fail होते हैं।" },
      { h: "क्यों अभी — The Urgency", b: "AI ने information access democratize कर दिया है। जो student सिर्फ याद करता है वह AI से compete नहीं कर सकता। जो student सोचता है — वह AI को direct कर सकता है। यह shift अभी हो रही है।" },
      { h: "क्यों GITA — The Differentiator", b: "कोई भी school program thinking को measure नहीं करता। GITA पहला है जो GCS score से cognitive growth track करता है — teachers के लिए, students के लिए, और parents के लिए।" }
    ],
    offers: [
      { n: "कैसे — Pilot First (1 Grade, 1 Term)", d: "शुरुआत एक grade से। एक semester का pilot। Teachers trained, students assessed, results documented। Full commitment तभी जब दोनों parties satisfied हों।" },
      { n: "कैसे — Teacher Certification (2 Days)", d: "GITA Certified Thinking Educator — 2-day intensive। Teachers learn to embed thinking in Math, Science, English — without changing what they teach, only how." },
      { n: "कैसे — Student GCS Assessment", d: "हर student को 7-dimension cognitive profile। Annual tracking। Progress visible to school, teacher, and parent। School Thinking Index generate होता है।" },
      { n: "कैसे — Ongoing Support", d: "Monthly check-in। Resource updates। GITA coordinator assigned। School कभी अकेला नहीं।" }
    ],
    outcomes: ["GITA Certified Thinking School designation", "Per-student annual GCS Development Report", "Teacher Thinking Educator credentials", "School Thinking Index (accreditation + parent confidence)"],
    fee: { model: "Lump Sum MOU Fee", pilot: "₹75,000 — 1 Grade, 1 Term Pilot (up to 120 students)", standard: "₹2,50,000/year — Full School Partnership (Grade 6-12)", teacher: "₹8,000/teacher — Certification included in MOU", note: "Pilot fee adjustable against full MOU if school converts within 3 months" },
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('school')"
  },

  {
    id: "ib-cambridge",
    tag: "Who GITA Serves · Schools K-12",
    icon: "🌍",
    title: "IB & Cambridge Schools",
    subtitle: "GCS — The Missing Metric in International Education",
    desc: "IB और Cambridge की philosophy already thinking-forward है। लेकिन उनके पास एक चीज़ नहीं है — एक standardized cognitive score जो thinking quality को measurable और globally credentialed बनाए। GCS वही है।",
    quote: "IB teaches students to think across disciplines. GCS proves how well they actually do it.",
    problem: [
      { h: "क्यों — The Measurement Gap", b: "TOK (Theory of Knowledge) philosophically rich है लेकिन cognitively unmeasured। IB students thinking करते हैं — लेकिन उनकी thinking quality का कोई verifiable score नहीं। GCS यह gap भरता है।" },
      { h: "क्यों अभी — University Applications", b: "Top global universities — Harvard, Oxford, NUS — अब holistic admissions देख रहे हैं। एक verified GCS score जो structured thinking quality document करे, हर दूसरे applicant से अलग करता है।" },
      { h: "क्यों GITA — Global Standard", b: "IB global है। Cognitive assessment अभी तक नहीं था। GCS पहला standardized cognitive credential है जो IB के साथ seamlessly integrate होता है और globally recognized है।" }
    ],
    offers: [
      { n: "कैसे — TOK Integration", d: "TPO को Theory of Knowledge, Extended Essay और CAS के साथ map किया जाता है। Existing IB structure में fit — कोई disruption नहीं, सिर्फ cognitive depth add होती है।" },
      { n: "कैसे — Student GCS Portfolio", d: "Grade 9 से Grade 12 तक cognitive development portfolio। University applications में include करने योग्य। Harvard, Oxford के admissions offices इसे समझते हैं।" },
      { n: "कैसे — Faculty Cognitive Workshop", d: "IB coordinators और subject teachers के लिए GITA workshop। Cognitive dimensions को subject groups में कैसे embed करें — practical, not theoretical।" },
      { n: "कैसे — Annual GCS Certification", d: "हर student को annual GCS certificate। IB diploma के साथ — एक globally unique cognitive credential।" }
    ],
    outcomes: ["GCS-TOK Integration documentation for IB coordinator", "Student GCS Portfolio for university applications", "Faculty Cognitive Workshop certification", "Global university application cognitive edge"],
    fee: { model: "Lump Sum MOU Fee", pilot: "₹1,25,000 — 1 Grade Pilot (Grade 11, up to 60 students)", standard: "₹4,00,000/year — Full IB School Partnership", teacher: "₹12,000/IB coordinator — Advanced certification included", note: "IB schools qualify for GITA Global Partner designation — co-branding available" },
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('school')"
  },

  {
    id: "rbse-schools",
    tag: "Who GITA Serves · Schools K-12",
    icon: "📘",
    title: "RBSE & State Board Schools",
    subtitle: "राजस्थान के स्कूलों में Cognitive Revolution",
    desc: "RBSE और state board schools में India के सबसे ज़्यादा students पढ़ते हैं — और thinking education की सबसे कम पहुँच यहीं है। GITA का TPO Junior Hindi-compatible curriculum यह असमानता खत्म करने के लिए बना है।",
    quote: "सरकारी स्कूल का बच्चा भी उसी तरह सोच सकता है जैसे किसी elite school का — बस उसे सिखाने वाला चाहिए।",
    problem: [
      { h: "क्यों — The Access Gap", b: "English-medium और private schools में cognitive tools पहले पहुँचते हैं। RBSE students — जो competitive exams में लाखों की तादाद में बैठते हैं — thinking education से वंचित रहते हैं। यह सिर्फ educational gap नहीं — यह opportunity gap है।" },
      { h: "क्यों अभी — Competitive Exam Reality", b: "UPSC, RPSC, Rajasthan Police, REET — सभी में reasoning और analytical thinking decisive होती है। जो student Grade 6 से thinking train करे, वह Grade 12 तक किसी भी coaching से आगे होगा।" },
      { h: "क्यों GITA — Hindi-First Design", b: "GITA का TPO Junior पहला structured thinking program है जो Hindi medium में fully designed है — Rajasthani context, RBSE syllabus mapping, और government school reality को ध्यान में रखकर।" }
    ],
    offers: [
      { n: "कैसे — Hindi-Compatible Pilot (1 Class)", d: "एक class से शुरू। Class 8 या 9 recommended। एक semester pilot। Hindi में सब कुछ — worksheets, assessments, teacher materials।" },
      { n: "कैसे — Teacher Training (Hindi Medium)", d: "GITA Certified Thinking Educator — Hindi में। 2-day program। Teachers सीखते हैं कि Hindi, Science, Social Science में thinking कैसे embed करें।" },
      { n: "कैसे — Student GCS Assessment (Hindi)", d: "7-dimension cognitive profile हिंदी में। Annual report। Parents को समझ आने वाली भाषा में — उनके बच्चे की सोचने की क्षमता कहाँ है और कहाँ जानी है।" },
      { n: "कैसे — Government Liaison Support", d: "GITA government-aided और semi-government schools के साथ partnership documentation तैयार करता है। Administrative process में full support।" }
    ],
    outcomes: ["Hindi TPO Junior curriculum (full academic year)", "Teacher Thinking Educator certificate (Hindi)", "Student GCS report Hindi में (per student)", "School Thinking Index — govt/semi-govt schools के लिए पहली बार"],
    fee: { model: "Lump Sum MOU Fee", pilot: "₹35,000 — 1 Class Pilot (up to 50 students, 1 term)", standard: "₹1,25,000/year — Full School Partnership (Class 6-10)", teacher: "₹5,000/teacher — Hindi certification included", note: "Government schools के लिए special CSR/government grant facilitation support available" },
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('school')"
  },

  // ── COLLEGES ──
  {
    id: "academic-colleges",
    tag: "Who GITA Serves · Colleges",
    icon: "📖",
    title: "Academic Colleges",
    subtitle: "Bridge the Employability Gap with Cognitive Certification",
    desc: "Arts, Science and Commerce graduates compete in a market that values what their degree never built: the ability to think under uncertainty. TPO Standard builds it. GCS certifies it.",
    quote: "A degree proves what you studied. GCS proves how you think.",
    problem: [
      { h: "The Employability Crisis", b: "India produces millions of graduates annually. Fewer than 40% are considered employment-ready by industry. The gap is not knowledge — it is cognitive competence." },
      { h: "NAAC Pressure", b: "NAAC accreditation increasingly demands value-added programs with measurable outcomes. TPO Standard is NAAC-compatible, outcome-documented, and adds genuine value — not just checkboxes." },
      { h: "Faculty Development Neglect", b: "Faculty cognitive development is consistently deprioritized. GITA's teacher certification upgrades teaching quality alongside student outcomes." }
    ],
    offers: [
      { n: "TPO Standard Program", d: "Semester elective or value-add certificate. 40-hour structured thinking curriculum. NAAC/UGC compatible documentation." },
      { n: "GITA Thinking Practitioner Credential", d: "Student-level certification on completion. Employer-recognized cognitive credential." },
      { n: "Faculty Certification Program", d: "GITA Certified Thinking Educator for faculty. Improves teaching methodology and cognitive engagement." },
      { n: "Institutional GCS Score", d: "College-level cognitive culture benchmark. Differentiator in rankings, accreditation, and student recruitment." }
    ],
    outcomes: ["NAAC-compatible value-added program", "Student GCS certification on completion", "Faculty Thinking Educator credentials", "Institutional cognitive benchmark score"],
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('college')"
  },

  {
    id: "engineering-colleges",
    tag: "Who GITA Serves · Colleges",
    icon: "⚙️",
    title: "Engineering & Technical Institutions",
    subtitle: "AI Automates the Technical. Thinking Remains Human.",
    desc: "Engineering graduates are technically skilled. But AI is automating the technical layer. What remains distinctly human — and uniquely valuable — is exactly what GITA-ARC + TPO builds: systemic thinking, decision quality, and AI-era cognitive agility.",
    quote: "The engineer who thinks well will lead the engineers who only code well.",
    problem: [
      { h: "The AI Displacement Risk", b: "In 5 years, AI will automate 60-70% of standard engineering tasks. The engineers who survive and lead will be those with superior cognitive quality — not just technical skill." },
      { h: "Placement Competitiveness", b: "Top companies hire for problem-solving, systems thinking and decision quality. Technical skills are assumed. Cognitive excellence is rare — and decisive in selection." },
      { h: "AICTE Compliance", b: "AICTE's outcome-based education framework requires documented cognitive skill development. TPO + GITA-ARC provides the program, the measurement, and the documentation." }
    ],
    offers: [
      { n: "TPO + GITA-ARC Program", d: "Combined cognitive + AI-readiness program. Systemic thinking, decision architecture, cognitive agility for AI-era engineering roles." },
      { n: "AICTE-Compatible Documentation", d: "Full outcome mapping, attendance records, and GCS score reports for accreditation compliance." },
      { n: "Placement Profile Enhancement", d: "Student GCS scores and TPO certificates included in placement profiles. Demonstrated cognitive edge." },
      { n: "Innovation Thinking Lab", d: "GITA-designed thinking lab setup within the institution. Physical cognitive training space." }
    ],
    outcomes: ["AI-readiness cognitive training", "AICTE outcome documentation", "Student placement profile enhancement", "Innovation Thinking Lab setup"],
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('technical')"
  },

  {
    id: "professional-colleges",
    tag: "Who GITA Serves · Colleges",
    icon: "👔",
    title: "Professional Colleges — MBA, Law, Medical, CA",
    subtitle: "Professional Skills Without Thinking Quality Produce Technicians, Not Leaders",
    desc: "MBA programs teach strategy. Law programs teach precedent. Medical programs teach diagnosis. None teach the cognitive foundation that makes all of these better: structured thinking quality.",
    quote: "Professionals are trained to solve known problems. Leaders are trained to think through unknown ones.",
    problem: [
      { h: "The Professional-Leader Gap", b: "Professional colleges produce highly skilled practitioners. But leadership — which all professional careers eventually demand — requires cognitive capabilities that professional education never builds." },
      { h: "Domain Blindness", b: "MBA graduates think in business frameworks. Lawyers think in legal frameworks. Doctors think in clinical frameworks. None think across frameworks — which is what complex decisions require." },
      { h: "CPD Requirement", b: "Continuing Professional Development hours are required across MBA, Law and Medical fields. GITA TPO Advanced qualifies as CPD — adding value while meeting compliance requirements." }
    ],
    offers: [
      { n: "TPO Advanced Program", d: "Domain-specific thinking program for professional graduates. Case studies from MBA, Law, Medical and CA contexts." },
      { n: "CPD Hours Documentation", d: "GITA TPO Advanced qualifies for CPD credits across recognized professional bodies." },
      { n: "Leadership Thinking Credential", d: "Advanced cognitive credential for professional college graduates entering leadership tracks." },
      { n: "Faculty Executive Program", d: "Senior faculty and deans cognitive development. For institutions that want to lead, not follow." }
    ],
    outcomes: ["Domain-specific advanced TPO program", "CPD hours documentation", "Leadership cognitive credential", "Faculty executive cognitive development"],
    cta: "Download MOU & Inquire",
    ctaFn: "openMouOverlay('professional')"
  },

  // ── CORPORATES ──
  {
    id: "mncs-gccs",
    tag: "Who GITA Serves · Corporates & GCCs",
    icon: "🌐",
    title: "MNCs & Global Capability Centers",
    subtitle: "Build the Cognitive Quality That Global Roles Demand",
    desc: "GCC centers in India's tier-2 cities have the technical talent. What separates teams that get promoted to global leadership from those that stay in execution roles is cognitive quality — and GITA measures and builds exactly that.",
    quote: "Tier-2 cities have first-tier talent. What they need is first-tier thinking quality.",
    problem: [
      { h: "The Global Leadership Gap", b: "Indian GCC talent is technically excellent. But global leadership roles require cognitive capabilities — systems thinking, decision quality, bias awareness — that technical training never builds." },
      { h: "L&D ROI Problem", b: "Most corporate L&D is unmeasurable. GITA delivers before-and-after GCS scores — making cognitive investment the most measurable L&D spend in the organization." },
      { h: "Retention Through Development", b: "Top talent leaves when growth stalls. GITA's TPO program is a retention tool — a structured, credentialed cognitive development path that ambitious professionals want." }
    ],
    offers: [
      { n: "Organizational GCS Score", d: "Company-level cognitive benchmark. Team profiles. Leadership thinking assessment. Annual Cognitive Health Report for stakeholders." },
      { n: "TPO Corporate Cohort", d: "12-week structured thinking program for teams of 20-200. Cohort-based. Measurable GCS improvement. Credential on completion." },
      { n: "Leadership Thinking Assessment", d: "CXO and senior leadership individual cognitive profiles. Confidential. Comprehensive. Action-oriented." },
      { n: "Annual Cognitive Health Report", d: "Board-presentable organizational cognitive benchmark report. Year-on-year cognitive culture tracking." }
    ],
    outcomes: ["Org-level GCS Cognitive Score", "Measurable L&D ROI via GCS", "Leadership cognitive profiles", "Annual Cognitive Health Report"],
    cta: "Request Corporate Proposal",
    ctaFn: "openContact()"
  },

  {
    id: "large-corporates",
    tag: "Who GITA Serves · Corporates & GCCs",
    icon: "🏭",
    title: "Large Indian Corporates",
    subtitle: "Cognitive Capital as Strategic Competitive Advantage",
    desc: "The next competitive advantage is not technology — every organization has access to the same tools. It is the quality of thinking that uses those tools. GITA builds cognitive capital — the only advantage that compounds.",
    quote: "Technology is the same for everyone. Thinking quality is not.",
    problem: [
      { h: "Decision Quality at Scale", b: "Large organizations make thousands of decisions daily. The aggregate quality of those decisions — shaped by cognitive patterns, biases and frameworks — determines organizational performance." },
      { h: "Middle Management Ceiling", b: "India's large corporates have a chronic middle management problem — technically competent, cognitively plateaued. TPO programs break this ceiling systematically." },
      { h: "Innovation Stagnation", b: "Innovation does not fail for lack of ideas. It fails for lack of thinking quality — the ability to evaluate ideas, reduce bias in selection, and make bold decisions with incomplete information." }
    ],
    offers: [
      { n: "Team TPO Programs", d: "Department-level and cross-functional TPO cohorts. From junior managers to senior leadership — a cognitive development path for every level." },
      { n: "Decision Quality Benchmarking", d: "Audit the quality of decisions at team and organizational level. Identify cognitive bottlenecks. Build decision architecture." },
      { n: "GITA-Certified L&D Integration", d: "Integrate GITA into existing L&D infrastructure. Co-brand with HR teams. Issue GITA-certified credentials under your organization's name." },
      { n: "Innovation Thinking Sprint", d: "Intensive 3-day thinking sprint for product, strategy and innovation teams. GCS-measured before and after." }
    ],
    outcomes: ["Measurable decision quality improvement", "Middle management cognitive development", "GITA-certified L&D program", "Innovation Thinking Sprint outcomes"],
    cta: "Request Corporate Proposal",
    ctaFn: "openContact()"
  },

  {
    id: "startups",
    tag: "Who GITA Serves · Corporates & GCCs",
    icon: "🚀",
    title: "Startups & Innovation Labs",
    subtitle: "Thinking Quality Is the Real Startup Moat",
    desc: "Startups fail not for lack of passion — but for lack of thinking quality. Founder cognitive biases, poor decision architecture, and reactive thinking are the hidden killers. GITA gives founders the cognitive infrastructure that scales.",
    quote: "Every startup has a product. The ones that win have a thinking system.",
    problem: [
      { h: "Founder Blind Spots", b: "The same conviction that makes founders bold makes them blind to critical signals. Confirmation bias, overconfidence and sunk cost fallacy — unaddressed — kill startups slowly." },
      { h: "Talent Attraction", b: "Top talent evaluates leadership quality before joining startups. GCS-certified founding teams signal cognitive seriousness — a differentiator in a market where everyone claims to be visionary." },
      { h: "Investor Confidence", b: "Investors bet on founders first, product second. A documented cognitive development program signals that founders are building not just a product but themselves — which investors reward." }
    ],
    offers: [
      { n: "Founder GCS Certification", d: "Individual GCS assessment for co-founders. Identify cognitive blind spots before they become company problems." },
      { n: "Founding Team Audit", d: "Team-level cognitive profile. Identify complementary and conflicting cognitive patterns in the founding team." },
      { n: "Innovation Thinking Sprint", d: "Intensive 3-day sprint for product and strategy teams. Structured ideation, decision quality, bias reduction." },
      { n: "Investor-Ready Cognitive Report", d: "Documented cognitive development program for due diligence. Shows investors that leadership is building deliberately." }
    ],
    outcomes: ["Founder cognitive blind spot identification", "Founding team cognitive profile", "Innovation Sprint outcomes", "Investor-ready cognitive documentation"],
    cta: "Start Free Audit",
    ctaFn: "openAudit()"
  },

  // ── MSME ──
  {
    id: "msme-sector",
    tag: "Who GITA Serves · MSMEs",
    icon: "⚙️",
    title: "MSME Sector",
    subtitle: "Big-Company Cognitive Quality at MSME Budgets",
    desc: "MSMEs make high-stakes decisions daily — hiring, pricing, expansion, partnerships — often without the structured thinking frameworks that large organizations use. GITA brings those frameworks to MSMEs, affordably.",
    quote: "The MSME that thinks better will outgrow the one that merely works harder.",
    problem: [
      { h: "Decision Quality Without Infrastructure", b: "MSME owners make critical decisions intuitively — without data, without frameworks, without a second opinion. Thinking quality training builds the internal infrastructure for better decisions." },
      { h: "Talent vs Thinking", b: "MSMEs invest in hiring skilled people but rarely in developing the thinking quality of their leadership. The bottleneck is almost always the owner's or manager's cognitive patterns, not the team's skill." },
      { h: "Growth Ceiling", b: "Most MSMEs plateau. Not for lack of effort — but because scaling requires thinking differently, not just doing more. TPO builds the cognitive shift that growth demands." }
    ],
    offers: [
      { n: "MSME Free Thinking Audit", d: "Free GCS baseline for MSME owners and key managers. Instant report. No commitment required." },
      { n: "MSME Cognitive Health Certificate", d: "Special MSME pricing. Organization-level cognitive audit. Certificate for stakeholders and partners." },
      { n: "Team Decision Quality Audit", d: "Key team cognitive profiles. Identify decision bottlenecks. Build a thinking culture without a large L&D budget." },
      { n: "Affordable TPO Workshop", d: "1-day intensive thinking workshop for MSME teams. Practical. Immediately applicable. GITA certified." }
    ],
    outcomes: ["Owner and manager GCS baseline", "MSME Cognitive Health Certificate", "Team decision quality audit", "Affordable 1-day TPO workshop"],
    cta: "Start Free Audit",
    ctaFn: "openAudit()"
  },

  {
    id: "industry-associations",
    tag: "Who GITA Serves · MSMEs",
    icon: "🤝",
    title: "Industry Associations",
    subtitle: "Sector-Wide Cognitive Benchmarks — FICCI, CII, ASSOCHAM",
    desc: "Industry associations represent thousands of MSMEs and businesses. GITA partners with associations to deliver cognitive development at scale — sector benchmarks, bulk certification, and national thinking summits.",
    quote: "When an entire sector thinks better, it competes better.",
    problem: [
      { h: "Member Development Gap", b: "Associations offer legal, compliance and networking support. Almost none offer cognitive development — the highest-leverage investment any business leader can make." },
      { h: "Sector Competitiveness", b: "Global competition requires sector-wide cognitive uplift, not just individual company improvement. A sector benchmark tells the entire sector where it stands — and what to build." },
      { h: "National Relevance", b: "FICCI, CII and ASSOCHAM operate at national policy level. A National Sector Cognitive Report positions the association as a thought leader — not just a lobby group." }
    ],
    offers: [
      { n: "Sector Cognitive Benchmark Report", d: "Annual cognitive assessment across association members. Sector GCS average. National publication. Policy input." },
      { n: "Bulk Certification Programs", d: "Discounted GITA certification for association members. Volume pricing. Co-branded delivery." },
      { n: "Annual MSME Thinking Summit", d: "GITA co-hosts annual thinking summit with the association. National speakers. Media visibility. Member value." },
      { n: "Policy Thinking Input", d: "GITA research contributes to association policy recommendations — backed by cognitive data, not just industry opinion." }
    ],
    outcomes: ["Annual Sector Cognitive Benchmark Report", "Bulk member certification program", "Annual Thinking Summit co-hosting", "Policy input backed by cognitive data"],
    cta: "Discuss Partnership",
    ctaFn: "openContact()"
  },

  {
    id: "entrepreneur-networks",
    tag: "Who GITA Serves · MSMEs",
    icon: "📈",
    title: "Entrepreneur Networks & Accelerators",
    subtitle: "Thinking Quality as the Growth Differentiator",
    desc: "Accelerators and incubators invest in ideas and founders. GITA adds the cognitive layer — ensuring that the founders they invest in have the thinking quality to execute, adapt and scale.",
    quote: "The best accelerator invests in the founder's thinking, not just the founder's idea.",
    problem: [
      { h: "Founder Failure Pattern", b: "Most startup failures trace back to founder cognitive errors — confirmation bias, poor decision quality, groupthink in founding teams. GITA identifies these before they become fatal." },
      { h: "Cohort Consistency", b: "Accelerator cohorts vary wildly in cognitive quality. A GITA baseline audit at cohort start allows mentors to tailor support — and founders to understand their own cognitive starting point." },
      { h: "Alumni Differentiation", b: "Top accelerators produce top alumni. GITA certification gives accelerator alumni a cognitive credential — documenting that their thinking quality was built deliberately." }
    ],
    offers: [
      { n: "Cohort GCS Baseline Audit", d: "GCS audit for all founders at cohort start. Cognitive profile per founder. Mentorship mapped to cognitive needs." },
      { n: "Entrepreneur TPO Program", d: "8-week thinking development program designed for entrepreneur realities — fast, practical, immediately applicable." },
      { n: "Demo Day Cognitive Report", d: "At cohort end, each founder has a documented GCS improvement report. Shareable with investors." },
      { n: "Mentor Cognitive Alignment", d: "GITA audit for mentors. Match founder cognitive needs to mentor cognitive strengths." }
    ],
    outcomes: ["Cohort-start cognitive baseline", "Entrepreneur TPO program", "Demo Day cognitive improvement report", "Mentor-founder cognitive alignment"],
    cta: "Discuss Partnership",
    ctaFn: "openContact()"
  },

  // ── GOVT ──
  {
    id: "government",
    tag: "Who GITA Serves · Govt & Policy",
    icon: "🏛️",
    title: "Government & Policy Bodies",
    subtitle: "The Quality of Governance Is the Quality of Thinking",
    desc: "Every public policy decision affects millions. The thinking quality of decision-makers determines the quality of those decisions — yet government is the one domain where thinking quality is never formally measured. GITA changes that.",
    quote: "Nations are governed by decisions. Decisions are products of thinking. Thinking quality is governable.",
    problem: [
      { h: "Unaudited Decision-Making", b: "Governments audit finances, infrastructure and compliance — but never the thinking quality of decision-makers. The most consequential input to governance is also the most unmeasured." },
      { h: "Policy Complexity Without Frameworks", b: "Modern policy problems — climate, AI, health, economy — require systemic thinking across disciplines. Departmental silos and cognitive biases produce policies that are technically compliant but cognitively flawed." },
      { h: "Bureaucratic Cognitive Stagnation", b: "Government service attracts intelligent people — but provides no structured cognitive development. GITA is the first institution to offer a formal thinking quality program for civil servants and bureaucrats." }
    ],
    offers: [
      { n: "Governance Cognition Audit", d: "Departmental cognitive profile. Decision-making pattern assessment. Bias mapping for policy teams." },
      { n: "Bureaucrat Thinking Certification", d: "GCS certification for IAS, IPS and other civil service officers. A first-of-its-kind cognitive credential for public servants." },
      { n: "Policy Decision Quality Assessment", d: "Audit the thinking quality embedded in existing policy documents. Identify cognitive gaps before implementation." },
      { n: "National Cognitive Index Contribution", d: "GITA's research contributes to a National Cognitive Index — a country-level thinking quality benchmark." }
    ],
    outcomes: ["Department-level cognitive audit", "Civil service thinking certification", "Policy document cognitive quality review", "National Cognitive Index contribution"],
    cta: "Discuss Partnership",
    ctaFn: "openContact()"
  },

  {
    id: "ngos",
    tag: "Who GITA Serves · Govt & Policy",
    icon: "🌿",
    title: "NGOs & Think Tanks",
    subtitle: "Better Thinking for Greater Impact",
    desc: "NGOs and think tanks work on the world's hardest problems — with limited resources, political complexity and high stakes. Thinking quality is the highest-leverage investment they can make. GITA delivers it.",
    quote: "Social impact is not limited by resources alone. It is limited by the quality of thinking behind them.",
    problem: [
      { h: "Cognitive Bias in Impact Work", b: "NGOs are driven by values — which also make them vulnerable to confirmation bias, motivated reasoning and groupthink. GITA's audit surfaces these patterns without threatening the mission." },
      { h: "Think Tank Credibility", b: "Think tanks compete on the quality of their ideas. GCS certification positions think tank researchers and policy analysts as cognitively rigorous — not just ideologically motivated." },
      { h: "Donor Accountability", b: "Donors increasingly ask for outcome evidence. A documented cognitive quality program is an evidence layer that most NGOs cannot currently provide." }
    ],
    offers: [
      { n: "Policy Thinking Quality Audit", d: "Audit the cognitive quality of policy analysis and advocacy documents. Identify bias, reasoning gaps and systemic blind spots." },
      { n: "Team Civic Reasoning Certification", d: "GCS certification for NGO leadership and research teams. Cognitive credential for impact professionals." },
      { n: "Impact Thinking Programs", d: "TPO program designed for NGO and think tank professionals. Systemic thinking, ethical reasoning, decision quality." },
      { n: "Research Collaboration", d: "GITA co-publishes cognitive research with think tanks. Peer-reviewed contribution to policy and cognitive science." }
    ],
    outcomes: ["Policy document cognitive quality audit", "Team GCS certification", "Impact-focused TPO program", "Co-published research"],
    cta: "Discuss Partnership",
    ctaFn: "openContact()"
  },

  {
    id: "political-orgs",
    tag: "Who GITA Serves · Govt & Policy",
    icon: "🗳️",
    title: "Political Organizations",
    subtitle: "Ideology-Neutral Cognitive Excellence for Better Public Service",
    desc: "Political leadership requires the highest quality of thinking — across ideologies, under pressure, with incomplete information. GITA's cognitive training is ideology-neutral: it builds thinking quality, not political positions.",
    quote: "The quality of democracy is ultimately the quality of thinking by those who lead it.",
    problem: [
      { h: "Decision Quality Under Pressure", b: "Political decisions are made under extreme time pressure, public scrutiny and competing interests. Structured thinking frameworks — decision architecture, bias reduction — improve quality even under these conditions." },
      { h: "Communication Thinking", b: "Political communication fails not from lack of content but from cognitive gaps — inability to anticipate second-order effects, moral reasoning blind spots, and systemic thinking failures." },
      { h: "Leadership Development Vacuum", b: "Political parties invest in strategy and communication — never in cognitive development. GITA fills this gap: the cognitive infrastructure behind better political leadership." }
    ],
    offers: [
      { n: "Leadership Thinking Assessment", d: "Individual GCS assessment for political leaders and senior party members. Confidential. Action-oriented report." },
      { n: "Strategic Decision Quality", d: "Decision architecture workshops for strategic and policy decisions. Reduce cognitive errors in high-stakes choices." },
      { n: "Public Communication Thinking", d: "Cognitive quality review of public communications. Identify reasoning gaps, unintended implications and systemic blind spots." },
      { n: "Youth Political Leadership Program", d: "TPO program for young political leaders. Build the cognitive infrastructure of the next generation of public servants." }
    ],
    outcomes: ["Leader individual GCS profiles", "Strategic decision quality improvement", "Communication cognitive review", "Youth leadership TPO program"],
    cta: "Discuss Partnership",
    ctaFn: "openContact()"
  }

];

let currentServesIndex = 0;

function openServesDetail(id) {
  const idx = servesData.findIndex(d => d.id === id);
  if (idx === -1) return;
  currentServesIndex = idx;
  renderServesOverlay(idx);
  const el = document.getElementById('serves-overlay');
  el.style.display = 'block';
  el.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}

function closeServesOverlay() {
  document.getElementById('serves-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function navigateServes(dir) {
  currentServesIndex = (currentServesIndex + dir + servesData.length) % servesData.length;
  renderServesOverlay(currentServesIndex);
  document.getElementById('serves-overlay').scrollTop = 0;
}

function renderServesOverlay(idx) {
  const d = servesData[idx];
  document.getElementById('so-tag').textContent = d.tag;
  document.getElementById('so-title').textContent = d.icon + ' ' + d.title;

  const accent = d.id === 'cbse-icse' ? '#4A90E2' : d.id === 'ib-cambridge' ? '#50C878' : d.id === 'rbse-schools' ? '#FF7B54' : '#E8C87A';

  const problemHTML = d.problem.map(p => `
    <div style="padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-left:2px solid ${accent}55;margin-bottom:0.6rem;">
      <div style="font-size:0.82rem;color:${accent};font-weight:600;margin-bottom:0.3rem;">${p.h}</div>
      <div style="font-size:0.78rem;color:#D4DFF0;line-height:1.7;">${p.b}</div>
    </div>`).join('');

  const offersHTML = d.offers.map((o,i) => `
    <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border-top:1px solid rgba(255,255,255,0.04);align-items:start;">
      <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:${accent}33;font-weight:700;line-height:1;text-align:center;">0${i+1}</div>
      <div>
        <div style="font-size:0.85rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">${o.n}</div>
        <div style="font-size:0.77rem;color:#D4DFF0;line-height:1.65;">${o.d}</div>
      </div>
    </div>`).join('');

  const outcomesHTML = d.outcomes.map(o =>
    `<div style="font-size:0.78rem;color:#D4DFF0;padding:0.5rem 0;border-bottom:1px solid rgba(255,255,255,0.05);">✦ ${o}</div>`
  ).join('');

  const feeHTML = d.fee ? `
    <div style="background:rgba(232,200,122,0.04);border:1px solid ${accent}44;padding:1.5rem;margin-bottom:2rem;">
      <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:1rem;">Investment — ${d.fee.model}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:0.8rem;">
        <div style="padding:0.8rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);">
          <div style="font-size:0.6rem;color:rgba(232,200,122,0.6);margin-bottom:0.3rem;">PILOT</div>
          <div style="font-size:0.9rem;color:#E8C87A;font-weight:700;">${d.fee.pilot}</div>
        </div>
        <div style="padding:0.8rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);">
          <div style="font-size:0.6rem;color:rgba(232,200,122,0.6);margin-bottom:0.3rem;">FULL PARTNERSHIP</div>
          <div style="font-size:0.9rem;color:#E8C87A;font-weight:700;">${d.fee.standard}</div>
        </div>
      </div>
      <div style="font-size:0.75rem;color:#D4DFF0;padding:0.5rem;background:rgba(255,255,255,0.02);margin-bottom:0.4rem;">🎓 Teacher: ${d.fee.teacher}</div>
      <div style="font-size:0.7rem;color:rgba(212,212,212,0.5);font-style:italic;">* ${d.fee.note}</div>
    </div>` : '';

  document.getElementById('so-body').innerHTML = `
    <div style="text-align:center;margin-bottom:2.5rem;">
      <div style="font-size:3rem;margin-bottom:0.8rem;">${d.icon}</div>
      <div style="font-size:0.6rem;letter-spacing:0.2em;color:#E8C87A;text-transform:uppercase;margin-bottom:0.5rem;">${d.tag}</div>
      <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:300;color:#FFFFFF;line-height:1.15;margin-bottom:0.8rem;">${d.title}</h1>
      <div style="font-size:1rem;color:${accent}cc;font-family:'Cormorant Garamond',serif;font-style:italic;margin-bottom:1rem;">${d.subtitle}</div>
      <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.8;max-width:700px;margin:0 auto;">${d.desc}</p>
    </div>

    <div style="background:rgba(232,200,122,0.04);border-left:3px solid ${accent};padding:1.2rem 1.5rem;margin-bottom:2.5rem;font-family:'Cormorant Garamond',serif;font-size:1.05rem;color:rgba(232,200,122,0.9);font-style:italic;line-height:1.6;">
      "${d.quote}"
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2rem;margin-bottom:2.5rem;">
      <div>
        <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:1rem;">The Problem GITA Solves</div>
        ${problemHTML}
      </div>
      <div>
        <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:1rem;">What GITA Offers</div>
        <div style="background:rgba(255,255,255,0.01);border:1px solid rgba(255,255,255,0.06);">
          ${offersHTML}
        </div>
      </div>
    </div>

    <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(232,200,122,0.15);padding:1.5rem;margin-bottom:2rem;">
      <div style="font-size:0.6rem;letter-spacing:0.15em;color:#E8C87A;text-transform:uppercase;margin-bottom:1rem;">Measurable Outcomes</div>
      ${outcomesHTML}
    </div>

    ${feeHTML}

    <div style="text-align:center;padding-top:1rem;">
      <button onclick="${d.ctaFn};closeServesOverlay()" style="background:#E8C87A;color:#0D1F3C;border:none;padding:1rem 2.5rem;font-size:0.88rem;font-weight:700;cursor:pointer;letter-spacing:0.05em;margin:0.3rem;">${d.cta} →</button>
      <button onclick="closeServesOverlay()" style="background:transparent;border:1px solid rgba(232,200,122,0.3);color:#E8C87A;padding:1rem 1.5rem;font-size:0.82rem;cursor:pointer;margin:0.3rem;">← Back</button>
    </div>
  `;
}

/* --- chunk --- */

// ══ TOPIC DETAIL SYSTEM ══
  const topicData = [
  {
    id: 1,
    module: "Module 01 — Foundation of Growth",
    en: "The Power of Why, How & What",
    hi: "क्यों, कैसे और क्या की शक्ति",
    icon: "🔍",
    gcs: "Clarity Thinking",
    why: "ज़्यादातर लोग 'क्या करना है' जानते हैं — लेकिन 'क्यों करना है' नहीं। बिना 'क्यों' के कोई भी action sustainable नहीं होता। Simon Sinek ने prove किया — Apple, Martin Luther King, Wright Brothers — सब 'Why' से शुरू हुए।",
    what: "तीन सवाल जो हर decision, हर goal, हर relationship को define करते हैं। क्यों = purpose। कैसे = process। क्या = output। यह framework सीखकर आप हर situation में clarity पाते हैं।",
    example: "एक student exam के लिए पढ़ता है — 'क्या' clear है। लेकिन जब 'क्यों' clear नहीं — तो motivation 3 दिन में खत्म हो जाता है। जिस student का 'क्यों' strong होता है — वो 3 महीने consistent रहता है।",
    insight: "Purpose-driven action always outlasts pressure-driven action. जो क्यों जानता है, वो किसी भी कैसे को handle कर सकता है।",
    quote: "He who has a why to live can bear almost any how. — Friedrich Nietzsche"
  },
  {
    id: 2,
    module: "Module 01 — Foundation of Growth",
    en: "Education is Transformation, Not Just Information",
    hi: "शिक्षा परिवर्तन का नाम है, केवल जानकारी का नहीं",
    icon: "🌱",
    gcs: "Reflective Thinking",
    why: "India में हर साल करोड़ों students graduate होते हैं — information से भरे, लेकिन transformation से खाली। Education का असली purpose grades नहीं — behavior change है। जो education आपको बदलती नहीं, वो education नहीं — entertainment है।",
    what: "असली शिक्षा तीन levels पर काम करती है: Knowledge (जानना) → Understanding (समझना) → Application (जीना)। ज़्यादातर schools सिर्फ पहले level तक पहुँचती हैं। GITA तीसरे level तक ले जाता है।",
    example: "आपने 'time management' के बारे में 10 किताबें पढ़ी हैं — फिर भी समय बर्बाद होता है। यही proof है कि information मिली, transformation नहीं। GITA का approach: सीखो → करो → बदलो।",
    insight: "Information gives you knowledge. Reflection gives you wisdom. Application gives you results. सिर्फ तीसरा matter करता है।",
    quote: "The goal of education is not to increase the amount of knowledge but to create possibilities for a child to invent and discover. — Jean Piaget"
  },
  {
    id: 3,
    module: "Module 01 — Foundation of Growth",
    en: "Listen & Read Slowly & Actively to Grow Fast",
    hi: "तेज़ी से बढ़ने का रहस्य — धीरे और सक्रिय रूप से सुनना-पढ़ना",
    icon: "👂",
    gcs: "Analytical Thinking",
    why: "Speed reading और multitasking एक myth है। Research prove करती है — जो लोग slowly और actively सुनते/पढ़ते हैं, वो 60% ज़्यादा retain करते हैं। Fast consumption = zero retention। Slow consumption = deep transformation।",
    what: "Active listening के 5 levels। Passive vs Active reading का difference। Note-taking के वो तरीके जो memory को 3x boost करते हैं। एक skill जो हर दूसरी skill को faster बनाती है।",
    example: "TED Talk 18 minutes में। जो person passive सुनता है — 24 hours बाद 10% याद। जो active notes लेता है, questions पूछता है — एक हफ्ते बाद भी 70% याद। Same content, completely different outcome।",
    insight: "The fastest learners are the slowest consumers. Speed में ego है, depth में growth है।",
    quote: "Most people do not listen with the intent to understand; they listen with the intent to reply. — Stephen Covey"
  },
  {
    id: 4,
    module: "Module 01 — Foundation of Growth",
    en: "Communication & Its Power",
    hi: "संचार और उसकी शक्ति",
    icon: "💬",
    gcs: "Expressive Thinking",
    why: "Harvard Business Review: Executives spend 70-80% of their time communicating. फिर भी communication formally कभी नहीं सिखाया जाता। Promotions, relationships, leadership — सब communication quality पर depend करते हैं।",
    what: "Communication के 4 dimensions: Verbal, Non-verbal, Written, Listening। हर dimension में common mistakes जो smart लोग भी करते हैं। एक framework जो आपकी हर बात को more compelling बनाता है।",
    example: "Same idea — दो लोग present करते हैं। एक rejected। एक accepted। Difference idea का नहीं — communication का था। Steve Jobs vs Woz: दोनों genius, लेकिन Apple को Jobs ने sell किया — Woz ने नहीं।",
    insight: "You don't get what you deserve. You get what you communicate. Real world में best communicator जीतता है, not the best thinker।",
    quote: "The single biggest problem in communication is the illusion that it has taken place. — George Bernard Shaw"
  },
  {
    id: 5,
    module: "Module 01 — Foundation of Growth",
    en: "Decision — The Root of Every Success & Failure",
    hi: "निर्णय — हर सफलता और असफलता की जड़",
    icon: "⚡",
    gcs: "Decision Quality",
    why: "हर success और failure एक decision का result है। Jeff Bezos ने 1994 में Amazon शुरू करने का decision लिया। आपके जीवन की हर situation — relationship, career, health — किसी न किसी decision की outcome है।",
    what: "Decision quality को improve करने के 5 proven frameworks। Cognitive biases जो हर decision को silently distort करती हैं। Pre-mortem technique जो bad decisions को early identify करती है। यह GITA का core module है।",
    example: "Warren Buffett: 'I only make a few great decisions per decade.' उनकी wealth 50+ साल में 10 decisions से आई। Quality of decisions > Quantity of decisions। एक right decision एक life बदल सकता है।",
    insight: "हर decision आपकी thinking का mirror है। Thinking improve करो — decisions automatically improve होंगे। यही GITA का core philosophy है।",
    quote: "In any moment of decision, the best thing you can do is the right thing. The worst thing you can do is nothing. — Theodore Roosevelt"
  },
  {
    id: 6,
    module: "Module 02 — Thinking & Innovation ✦ Core",
    en: "How to Activate the CEO of Your Mind (Frontal Cortex)",
    hi: "दिमाग के CEO को सक्रिय कैसे करें — फ्रंटल कॉर्टेक्स",
    icon: "🧠",
    gcs: "Cognitive Activation",
    why: "Frontal Cortex — brain का वो हिस्सा जो planning, decision-making, self-control, और creativity manage करता है। 95% लोग इसे कभी fully activate नहीं करते। यही 5% और 95% का difference है।",
    what: "Frontal Cortex कैसे काम करता है। कौन सी daily habits इसे weaken करती हैं (social media, multitasking, junk food)। कौन सी practices इसे strengthen करती हैं। एक 21-day activation protocol।",
    example: "Chess grandmasters, top surgeons, और elite decision-makers — सबका frontal cortex activity scan में dramatically अलग दिखती है। यह genetic नहीं है — trained है। आप भी train कर सकते हैं।",
    insight: "आपका frontal cortex आपका CEO है — लेकिन आपने उसे कभी काम नहीं दिया। आज से दो। Results तीन हफ्तों में दिखेंगे।",
    quote: "The brain is not a vessel to be filled, but a fire to be kindled. — Plutarch"
  },
  {
    id: 7,
    module: "Module 02 — Thinking & Innovation ✦ Core",
    en: "The Power of Thoughts & Thinking Framework",
    hi: "विचारों की शक्ति और सोच का पूरा ढाँचा",
    icon: "💡",
    gcs: "Structural Thinking",
    why: "एक average person 60,000-70,000 thoughts per day सोचता है। इनमें से 80% negative और 95% repetitive होते हैं। जो thoughts आप habitually सोचते हैं — वही आपकी reality बनते हैं।",
    what: "Thoughts → Beliefs → Decisions → Actions → Results — यह chain कैसे काम करती है। Thinking के 7 types (GITA Framework)। अपने dominant thinking patterns कैसे identify करें। Thinking upgrade कैसे करें।",
    example: "Henry Ford: 'Whether you think you can or think you can't — you are right.' Ford ने अपने engineers को impossible task दिया (V8 engine)। उन्होंने कहा impossible। Ford ने कहा करो। 6 महीने में हो गया।",
    insight: "आपकी सबसे limiting belief आपकी सबसे powerful thought है। उसे identify करो — और replace करो। यही GITA GCS करता है।",
    quote: "You are today where your thoughts have brought you; you will be tomorrow where your thoughts take you. — James Allen"
  },
  {
    id: 8,
    module: "Module 02 — Thinking & Innovation ✦ Core",
    en: "Emotional Intelligence & Decision-Making Process",
    hi: "भावनात्मक बुद्धिमत्ता और निर्णय लेने की प्रक्रिया",
    icon: "❤️",
    gcs: "Emotional Reasoning",
    why: "Daniel Goleman research: EQ (Emotional Intelligence) IQ से 2x ज़्यादा career success predict करता है। 90% top performers high EQ रखते हैं। बिना EQ के high IQ भी consistently poor decisions लेता है।",
    what: "EQ के 5 components (Self-awareness, Self-regulation, Motivation, Empathy, Social skills)। Emotions और decisions का neuroscience। Amygdala hijack क्या है और इससे कैसे बचें। EQ improve करने का 30-day practice।",
    example: "Jeff Bezos का 'regret minimization framework' — एक EQ-based decision tool। 80 साल की उम्र में देखने पर कौन सा decision आपको regret नहीं होगा? इसी से उन्होंने Amazon start किया।",
    insight: "Emotions data हैं — distraction नहीं। High EQ का मतलब emotions suppress करना नहीं — उन्हें intelligently use करना है।",
    quote: "It is very important to understand that emotional intelligence is not the opposite of intelligence, it is not the triumph of heart over head — it is the unique intersection of both. — David Caruso"
  },
  {
    id: 9,
    module: "Module 02 — Thinking & Innovation ✦ Core",
    en: "How to Break Comfort Zone — Good to Great",
    hi: "कम्फर्ट ज़ोन कैसे तोड़ें — अच्छे से महान बनने की यात्रा",
    icon: "🚀",
    gcs: "Growth Thinking",
    why: "Comfort zone वो invisible prison है जिसमें 95% लोग जीते और मर जाते हैं। हर great achievement — career में, relationships में, health में — comfort zone तोड़ने के बाद ही होती है। लेकिन brain naturally discomfort से बचता है — यह survival mechanism है, growth mechanism नहीं।",
    what: "Comfort zone की neuroscience — brain actually क्या feel करता है जब आप stretch करते हैं। तीन zones: Comfort, Stretch, Panic — और कहाँ रहना है। Discomfort को tolerate करने की capacity कैसे build करें। Good to Great का Jim Collins framework practically apply करना।",
    example: "Michael Jordan को NBA team से cut किया गया था। उसने उस rejection को comfort zone exit point बनाया। Arnold Schwarzenegger — Austria का एक poor kid — bodybuilder, movie star, Governor। हर step एक impossible comfort zone था। उन्होंने हर बार choose किया: stretch over safe।",
    insight: "आपकी life की quality आपके comfort zone की size के inversely proportional है। जितना बड़ा comfort zone — उतनी छोटी life। जितना ज़्यादा stretch — उतना ज़्यादा growth।",
    quote: "Life begins at the end of your comfort zone. — Neale Donald Walsch"
  },
  {
    id: 10,
    module: "Module 03 — Time, Money & Power",
    en: "The 80/20 Success Formula — The Lazy Billionaire Story",
    hi: "सफलता का 80/20 फार्मूला — Lazy Billionaire की कहानी",
    icon: "📊",
    gcs: "Strategic Thinking",
    why: "Pareto Principle: 80% results सिर्फ 20% efforts से आते हैं। Warren Buffett, Bill Gates, Elon Musk — सभी इस principle को deliberately apply करते हैं। Busy रहना ≠ Productive रहना।",
    what: "अपने 20% high-leverage activities कैसे identify करें। Time audit करने का 7-day method। 'Lazy Billionaire' framework — ज़्यादा result, कम effort। Focus vs. Busyness का difference।",
    example: "Apple: 2001 में 350 products थे। Steve Jobs ने return किया और 10 products रखे। 340 cancel किए। तीन साल में Apple history की सबसे बड़ी comeback। Less = More। यही 80/20 है।",
    insight: "Busyness is a form of laziness — lazy thinking and indiscriminate action. असली productive लोग कम करते हैं — लेकिन सही चीज़ें करते हैं।",
    quote: "It's not enough to be busy; so are the ants. The question is: What are we busy about? — Henry David Thoreau"
  },
  {
    id: 11,
    module: "Module 03 — Time, Money & Power",
    en: "Who Not How — Earn Smartly & Quickly",
    hi: '"कैसे नहीं, किससे" — समझदारी और तेजी से कमाई करें',
    icon: "🤝",
    gcs: "Collaborative Thinking",
    why: "ज़्यादातर लोग 'कैसे करूं' में अटके रहते हैं — 'किससे करूं' नहीं सोचते। Billionaires किसी भी problem का solution खुद नहीं ढूंढते — वो सही लोग ढूंढते हैं। यह single shift income को 10x कर सकती है।",
    what: "Leverage के 4 types: People, Money, Media, Code। अपनी highest-value activities identify करना। Delegation framework। Network को asset की तरह build करना।",
    example: "Elon Musk एक साथ Tesla, SpaceX, X, Neuralink चला रहा है। यह possible नहीं है अगर वो 'कैसे' में अटका होता। वो 'किसे' find करता है। 'Who' thinking ने उसे parallel universes में काम करने दिया।",
    insight: "आपकी income आपके closest 5 लोगों की average है — लेकिन आपकी growth उस network पर depend करती है जिसे आप अभी build कर रहे हैं।",
    quote: "You don't build a business. You build people, and then people build the business. — Zig Ziglar"
  },
  {
    id: 12,
    module: "Module 03 — Time, Money & Power",
    en: "Entrepreneurship & Startup Training",
    hi: "उद्यमिता और स्टार्टअप प्रशिक्षण",
    icon: "🚀",
    gcs: "Innovative Thinking",
    why: "India में 63 million MSMEs हैं — लेकिन 90% 5 साल में बंद हो जाते हैं। Reason: technical skills थीं, entrepreneurial thinking नहीं। Startup failure एक skill problem नहीं — एक thinking problem है।",
    what: "Entrepreneurial mindset vs Employee mindset। Idea validation framework (बिना पैसे लगाए)। First 100 customers कैसे acquire करें। Fail fast, learn faster methodology। Lean startup principles in Indian context।",
    example: "Zepto: 19-20 साल के founders। IIT dropout। ₹1000 crore company in 2 years। उनके पास experience नहीं था — लेकिन problem-solving thinking और execution speed थी। Age नहीं, thinking मायने रखती है।",
    insight: "हर employee एक entrepreneur है जिसने अभी decide नहीं किया। Entrepreneurship एक job title नहीं — एक thinking style है।",
    quote: "The entrepreneur always searches for change, responds to it, and exploits it as an opportunity. — Peter Drucker"
  },
  {
    id: 13,
    module: "Module 03 — Time, Money & Power",
    en: "The Relationship Between Thoughts and Money",
    hi: "विचारों और धन के बीच संबंध",
    icon: "💰",
    gcs: "Abundance Thinking",
    why: "Napoleon Hill ने 500 millionaires को 20 साल study किया। Conclusion: Wealth सबसे पहले mind में बनती है। Scarcity mindset vs Abundance mindset — यह एक thinking pattern है, inherited नहीं।",
    what: "Money beliefs कहाँ से आती हैं। Scarcity vs Abundance mindset की neuroscience। Financial freedom के लिए सबसे पहले कौन सी thinking shift ज़रूरी है। Wealth consciousness कैसे develop करें।",
    example: "Studies prove करती हैं — lottery winners जो पहले poor थे, 5 साल में वापस poor हो जाते हैं। और जो rich थे — उनसे पैसा छीनो, वो वापस rich हो जाते हैं। Wealth एक state of mind है।",
    insight: "आपका bank balance आपकी thinking का receipt है। Thinking change करो — balance automatically follow करेगा।",
    quote: "Riches begin in the form of thought. The amount is limited only by the person in whose mind the thought is put into motion. — Napoleon Hill"
  },
  {
    id: 14,
    module: "Module 03 — Time, Money & Power",
    en: "How Investing Time Multiplies Your Money",
    hi: "समय का निवेश आपकी आय को कई गुना बढ़ा सकता है",
    icon: "⏰",
    gcs: "Long-term Thinking",
    why: "Time सबसे democratic resource है — सबके पास 24 hours हैं। लेकिन Elon Musk और एक average person के results में फर्क है। Reason: Time allocation की thinking। जहाँ आप time invest करते हैं — वहीं से returns आते हैं।",
    what: "Time = Currency framework। Compound effect of daily habits। High-ROI time investments vs Low-ROI time drains। एक personal Time-Wealth audit। 'Deep Work' vs 'Shallow Work'।",
    example: "Warren Buffett: दिन का 80% पढ़ने में बिताते हैं। Bill Gates: 'Think Weeks' लेते हैं — बिना meetings के सिर्फ सोचने के लिए। दोनों के लिए thinking time = highest ROI investment।",
    insight: "हर घंटा जो आप learning में invest करते हैं — वो आने वाले सालों में exponential returns देता है। Time का compound interest money से ज़्यादा powerful है।",
    quote: "The key is not to prioritize what's on your schedule, but to schedule your priorities. — Stephen Covey"
  },
  {
    id: 15,
    module: "Module 04 — Branding & Problem Solving",
    en: "Power of a Cult Brand & How to Build One",
    hi: "कल्ट ब्रांड की शक्ति और उसे कैसे बनाएं",
    icon: "🎯",
    gcs: "Creative Thinking",
    why: "Apple, Harley Davidson, Amul — ये सिर्फ products नहीं, movements हैं। Cult brands price competition से ऊपर होते हैं। Loyal customers खुद marketing करते हैं। यह coincidence नहीं — intentional thinking का result है।",
    what: "Cult brand के 5 elements। Personal brand vs Corporate brand। Story-driven brand building। Community vs Audience का difference। अपना brand identity कैसे define करें।",
    example: "Harley Davidson: People Harley का tattoo बनवाते हैं। किसी और brand का? नहीं। यह इसलिए नहीं कि motorcycle best है — बल्कि इसलिए कि brand एक identity represent करता है। Identity > Product।",
    insight: "People don't buy what you do — they buy why you do it। Brand वो नहीं जो आप कहते हैं — brand वो है जो लोग आपके बारे में feel करते हैं।",
    quote: "A brand is no longer what we tell the consumer it is — it is what consumers tell each other it is. — Scott Cook"
  },
  {
    id: 16,
    module: "Module 04 — Branding & Problem Solving",
    en: "A Universal Formula to Solve Every Problem",
    hi: "हर समस्या को हल करने का सार्वभौमिक फार्मूला",
    icon: "🔧",
    gcs: "Problem-solving Thinking",
    why: "हर person, हर organization, हर nation — problems से define होती है। जो problems solve करना जानता है — वो lead करता है। Problem-solving एक natural talent नहीं — एक learnable skill है।",
    what: "GITA का Universal Problem-Solving Framework (5 steps)। Root cause analysis vs Symptom treatment। First Principles thinking। Problem reframing — सबसे powerful tool। Constraints को advantages में convert करना।",
    example: "Elon Musk: SpaceX rockets पहले $65 million प्रति launch थे। First Principles से सोचा — rocket materials actually कितने में पड़ते हैं? Answer: $2 million। बाकी सब assumed costs थे। Cost 97% कम हो गई।",
    insight: "हर problem एक disguised opportunity है — लेकिन सिर्फ उसे दिख सकती है जो सही framework से देख रहा हो।",
    quote: "If I had an hour to solve a problem, I'd spend 55 minutes thinking about the problem and 5 minutes thinking about solutions. — Albert Einstein"
  },
  {
    id: 17,
    module: "Module 05 — Leadership & Team Power",
    en: "Teams Rule — Herds Get Driven",
    hi: "टीमें राज करती हैं, झुंड केवल हांके जाते हैं",
    icon: "👥",
    gcs: "Systems Thinking",
    why: "No great achievement in history was done alone। Gandhi के साथ movement था। Jobs के साथ Woz था। Kohli के साथ team थी। Individual brilliance has limits। Team intelligence is limitless।",
    what: "Team vs Herd का fundamental difference। High-performance team के 5 characteristics (Google Aristotle Project)। Psychological safety क्या है और क्यों critical है। Team cognitive diversity कैसे build करें।",
    example: "Google ने Project Aristotle में 180 teams study कीं। Result: सबसे effective teams में IQ highest नहीं था — psychological safety highest थी। जहाँ लोग बिना डर के बोल सकते थे — वहाँ results best थे।",
    insight: "Team की strength उसके सबसे strong member की strength नहीं — उसकी collective thinking quality है। GITA यही build करता है।",
    quote: "Alone we can do so little; together we can do so much. — Helen Keller"
  },
  {
    id: 18,
    module: "Module 05 — Leadership & Team Power",
    en: "Your Network is Your Real Net Worth",
    hi: "आपका नेटवर्क ही आपकी असली नेटवर्थ है",
    icon: "🌐",
    gcs: "Relational Thinking",
    why: "Harvard 75-year study (longest ever): Happiness, health, और success सबसे ज़्यादा relationship quality पर depend करते हैं। LinkedIn data: 85% jobs network से मिलती हैं। आपका network literally आपका net worth है।",
    what: "Strategic networking vs Accidental networking। Network में give first philosophy। Weak ties की power (Mark Granovetter research)। Online और offline network build करने का practical system।",
    example: "Reid Hoffman (LinkedIn founder): अपने career में सबसे valuable resource अपना network मानते हैं। उनका rule: 'Always be in give mode.' जो सबसे ज़्यादा value देते हैं — उन्हें सबसे ज़्यादा value वापस मिलती है।",
    insight: "Networking का मतलब business card collect करना नहीं — genuine relationships में invest करना है। आप जो हैं + जो लोग आप जानते हैं = आपकी real power।",
    quote: "Your network is your net worth. — Porter Gale"
  },
  {
    id: 19,
    module: "Module 05 — Leadership & Team Power",
    en: "GCS Certification — Your Cognitive Credential",
    hi: "GCS सर्टिफिकेशन — आपकी संज्ञानात्मक साख",
    icon: "🏆",
    gcs: "Meta-cognition",
    why: "इस पूरे journey का culmination — एक verified, standardized cognitive credential जो prove करता है कि आपने सिर्फ information नहीं ली — आपने thinking quality build की। यह वो credential है जो degree से different है।",
    what: "GCS (Global Cognitive Score) के 7 dimensions। Assessment process। Certificate क्या prove करता है। इसे LinkedIn, resume, और interviews में कैसे use करें। आगे की cognitive development path।",
    example: "एक MBA graduate और एक GCS-certified professional — same interview में। MBA ने knowledge दिखाई। TPO certified ने thinking quality demonstrate की — structured problem decomposition, bias awareness, decision architecture। दूसरा select हुआ।",
    insight: "यह journey यहाँ खत्म नहीं होती — यहाँ असली journey शुरू होती है। TPO एक destination नहीं — एक passport है। अब आप हर situation में better think करने के लिए equipped हैं।",
    quote: "The measure of intelligence is the ability to change. — Albert Einstein"
  }
];


  function openTopicDetailAcademy(num) {
    const d = topicData.find(t => t.id === num);
    if (!d) return;

    const moduleColors = {
      1:'#4A90E2', 2:'#7B6CF6', 3:'#50C878', 4:'#FF7B54', 5:'#FF6B9D'
    };
    const moduleNum = d.id <= 5 ? 1 : d.id <= 8 ? 2 : d.id <= 13 ? 3 : d.id <= 15 ? 4 : 5;
    const mColor = moduleColors[moduleNum];

    document.getElementById('td-overlay').innerHTML = `
      <style>
        #td-overlay { font-family: 'DM Sans','Noto Sans Devanagari',sans-serif; }
        .td-hdr { position:sticky;top:0;z-index:10;background:rgba(6,12,26,0.97);backdrop-filter:blur(12px);padding:1rem 2rem;border-bottom:1px solid rgba(201,168,76,0.2);display:flex;justify-content:space-between;align-items:center; }
        .td-nav-btn { background:transparent;border:1px solid rgba(201,168,76,0.3);color:#C9A84C;padding:0.4rem 1rem;font-size:0.72rem;cursor:pointer;transition:all 0.2s;letter-spacing:0.05em; }
        .td-nav-btn:hover { background:rgba(201,168,76,0.1); }
        .td-nav-btn.primary { background:#C9A84C;color:#0A0F1E;font-weight:700;border-color:#C9A84C; }
        .td-nav-btn.primary:hover { background:#E8C87A; }
        .td-body { max-width:860px;margin:0 auto;padding:3rem 2rem 6rem; }
        .td-module-tag { display:inline-flex;align-items:center;gap:8px;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.25);padding:0.35rem 1rem;font-size:0.58rem;letter-spacing:0.18em;color:#C9A84C;text-transform:uppercase;margin-bottom:2rem; }
        .td-num { font-family:'Cormorant Garamond',serif;font-size:5rem;font-weight:900;line-height:1;background:linear-gradient(135deg,rgba(201,168,76,0.15),rgba(201,168,76,0.03));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;letter-spacing:-3px; }
        .td-title { font-family:'Cormorant Garamond',serif;font-size:clamp(1.8rem,3.5vw,2.6rem);font-weight:300;color:#fff;line-height:1.2;margin-bottom:0.5rem; }
        .td-title-hi { font-size:1rem;color:rgba(201,168,76,0.65);font-family:'Cormorant Garamond',serif;font-style:italic;margin-bottom:1.5rem; }
        .td-gcs { display:inline-flex;align-items:center;gap:6px;background:rgba(${mColor.replace('#','')},0.1);border:1px solid ${mColor}44;padding:0.3rem 0.9rem;font-size:0.62rem;letter-spacing:0.1em;color:${mColor};text-transform:uppercase;margin-bottom:2rem; }
        .td-quote { background:linear-gradient(135deg,rgba(201,168,76,0.08),rgba(201,168,76,0.02));border-left:3px solid rgba(201,168,76,0.6);padding:1.2rem 1.8rem;margin-bottom:2.5rem;font-family:'Cormorant Garamond',serif;font-size:1.05rem;color:rgba(240,208,128,0.9);font-style:italic;line-height:1.8; }
        .td-grid { display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(255,255,255,0.05);margin-bottom:1px; }
        .td-card { background:#0F1629;padding:1.8rem;transition:background 0.2s; }
        .td-card:hover { background:#131A2E; }
        .td-card-label { font-size:0.58rem;letter-spacing:0.18em;color:#C9A84C;text-transform:uppercase;margin-bottom:0.9rem;display:flex;align-items:center;gap:6px; }
        .td-card-text { font-size:0.82rem;color:#C8D4F0;line-height:1.85; }
        .td-example { background:#0F1629;padding:1.8rem;margin-bottom:1px; }
        .td-example:hover { background:#131A2E; }
        .td-insight { background:linear-gradient(135deg,rgba(201,168,76,0.07),rgba(201,168,76,0.02));border:1px solid rgba(201,168,76,0.2);padding:2rem;text-align:center;margin-top:1px; }
        .td-insight-label { font-size:0.58rem;letter-spacing:0.2em;color:#C9A84C;text-transform:uppercase;margin-bottom:1rem; }
        .td-insight-text { font-family:'Cormorant Garamond',serif;font-size:1.15rem;color:#fff;line-height:1.75;font-style:italic; }
        .td-cta-row { display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:3rem; }
        .td-cta-primary { background:#C9A84C;color:#0A0F1E;border:none;padding:1rem 2.2rem;font-size:0.82rem;font-weight:700;cursor:pointer;letter-spacing:0.08em;transition:background 0.2s; }
        .td-cta-primary:hover { background:#E8C87A; }
        .td-cta-outline { background:transparent;border:1px solid rgba(201,168,76,0.35);color:#C9A84C;padding:1rem 1.8rem;font-size:0.82rem;cursor:pointer;letter-spacing:0.05em;transition:all 0.2s; }
        .td-cta-outline:hover { background:rgba(201,168,76,0.08); }
        .td-progress { display:flex;gap:3px;margin-bottom:0.5rem; }
        .td-pip { height:3px;flex:1;background:rgba(255,255,255,0.08);transition:background 0.3s; }
        .td-pip.done { background:${mColor}; }
        .td-pip.active { background:#C9A84C; }
        @media(max-width:640px){ .td-grid{grid-template-columns:1fr;} .td-num{font-size:3.5rem;} }
      </style>

      <div class="td-hdr">
        <div>
          <div class="td-progress">
            ${Array.from({length:18},(_,i)=>`<div class="td-pip ${i<d.id-1?'done':i===d.id-1?'active':''}"></div>`).join('')}
          </div>
          <div style="font-size:0.62rem;color:rgba(200,212,240,0.6);letter-spacing:0.1em;">Topic ${d.id} of 18 &nbsp;·&nbsp; ${d.module}</div>
        </div>
        <div style="display:flex;gap:0.5rem;align-items:center;">
          ${d.id > 1 ? `<button class="td-nav-btn" onclick="openTopicDetailAcademy(${d.id-1})">← Prev</button>` : ''}
          ${d.id < 18 ? `<button class="td-nav-btn primary" onclick="openTopicDetailAcademy(${d.id+1})">Next →</button>` : `<button class="td-nav-btn primary" onclick="openAudit();closeTopicDetailAcademy()">Start GCS →</button>`}
          <button class="td-nav-btn" onclick="closeTopicDetailAcademy()" style="padding:0.4rem 0.7rem;">✕</button>
        </div>
      </div>

      <div class="td-body">

        <div style="display:flex;align-items:flex-end;gap:1.5rem;margin-bottom:1.5rem;">
          <div class="td-num">${String(d.id).padStart(2,'0')}</div>
          <div style="padding-bottom:0.5rem;">
            <div class="td-module-tag">✦ ${d.module}</div>
            <h1 class="td-title">${d.icon} ${d.en}</h1>
            <div class="td-title-hi">${d.hi}</div>
            <div class="td-gcs">GCS · ${d.gcs}</div>
          </div>
        </div>

        <div class="td-quote">"${d.quote}"</div>

        <div class="td-grid">
          <div class="td-card">
            <div class="td-card-label">🔍 क्यों ज़रूरी है</div>
            <div class="td-card-text">${d.why}</div>
          </div>
          <div class="td-card">
            <div class="td-card-label">📚 क्या सीखेंगे</div>
            <div class="td-card-text">${d.what}</div>
          </div>
        </div>

        <div class="td-example">
          <div class="td-card-label">💼 Real-World Example</div>
          <div class="td-card-text">${d.example}</div>
        </div>

        <div class="td-insight">
          <div class="td-insight-label">✦ Core Insight</div>
          <div class="td-insight-text">${d.insight}</div>
        </div>

        <div class="td-cta-row">
          ${d.id < 18
            ? `<button class="td-cta-primary" onclick="openTopicDetailAcademy(${d.id+1})">Next: Topic ${d.id+1} — ${topicData.find(t=>t.id===d.id+1)?.icon || ''} →</button>`
            : `<button class="td-cta-primary" onclick="openAudit();closeTopicDetailAcademy()">🧠 Start Your GCS Journey →</button>`}
          <button class="td-cta-outline" onclick="closeTopicDetailAcademy()">← Back to Course Map</button>
        </div>

      </div>
    `;
  const ov = document.getElementById('td-overlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
}


function closeTopicDetailAcademy() {
  const ov = document.getElementById('td-overlay');
  if (ov) { ov.style.display = 'none'; }
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

/* --- chunk --- */

// ════════════════════════════════════════════════
//  GITA APP — Fully Dynamic, All Cards Interactive
// ════════════════════════════════════════════════

const DATA = {

  boards: {
    cbse:      { label:'FOR CBSE SCHOOLS',      badgeClass:'badge-cbse',      thb:'CBSE' },
    cambridge: { label:'FOR CAMBRIDGE SCHOOLS',  badgeClass:'badge-cambridge', thb:'Cambridge' },
    rbse:      { label:'FOR RBSE SCHOOLS',        badgeClass:'badge-rbse',      thb:'RBSE' },
  },

  // ── HERO ──
  hero: {
    cbse:      { en:'NEP 2020 gave the <strong>direction</strong> — GITA built the <strong>road.</strong><br>A complete Thinking System for every CBSE classroom.',
                 hi:'NEP 2020 ने <strong>दिशा दी</strong> — GITA ने <strong>रास्ता बनाया।</strong><br>हर CBSE classroom के लिए एक पूरा Thinking System।' },
    cambridge: { en:'Cambridge develops global citizens.<br><strong>GITA gives them the thinking skills to lead the world.</strong>',
                 hi:'Cambridge global citizens बनाता है।<br><strong>GITA उन्हें दुनिया lead करने की thinking skills देता है।</strong>' },
    rbse:      { en:'RBSE builds academic depth.<br><strong>GITA adds the thinking skills every student needs for tomorrow.</strong>',
                 hi:'RBSE academic depth बनाता है।<br><strong>GITA वो thinking skills देता है जो हर बच्चे को कल चाहिए।</strong>' },
  },

  pills: {
    cbse:      { en:['Beyond NEP 2020','CBSE Aligned','Nursery–Class 12','NEP Compliant'],
                 hi:['NEP 2020 से आगे','CBSE के अनुसार','Nursery–Class 12','NEP Compliant'] },
    cambridge: { en:['Cambridge Compatible','Global Framework','Nursery–A Level','IB Aligned'],
                 hi:['Cambridge Compatible','Global Framework','Nursery–A Level','IB Aligned'] },
    rbse:      { en:['NEP Aligned','Rural Ready','Hindi Compatible','Nursery–Class 12'],
                 hi:['NEP के अनुसार','ग्रामीण के लिए','हिंदी Compatible','Nursery–Class 12'] },
  },

  // ── SECTION LABELS ──
  labels: {
    en: { s1:'02 — Comparison', s2:'03 — Why GITA', s3:'04 — Course Map', s4:'05 — AI Future',
          t1:'NEP vs CBSE vs GITA', t2:'Why Every School Needs GITA?', t3:'5 Stages, 14 Years of Journey', t4:'Who Will Thrive in the AI Era?',
          d1:'Click any card to explore the full comparison.',
          d2:'Click any card to learn more.',
          d3:'Click any stage to see the full curriculum.',
          d4:'Click any skill to understand why it matters.' },
    hi:  { s1:'02 — तुलना', s2:'03 — क्यों GITA', s3:'04 — कोर्स मैप', s4:'05 — AI भविष्य',
           t1:'NEP बनाम CBSE बनाम GITA', t2:'हर School को GITA क्यों चाहिए?', t3:'5 Stages, 14 साल की यात्रा', t4:'AI के युग में कौन आगे रहेगा?',
           d1:'पूरी तुलना देखने के लिए card पर click करें।',
           d2:'अधिक जानने के लिए card पर click करें।',
           d3:'पूरा curriculum देखने के लिए stage पर click करें।',
           d4:'यह skill क्यों ज़रूरी है, जानने के लिए click करें।' },
  },

  // ── COMPARISON ──
  compare: {
    cbse: {
      en: [
        { aspect:'Nature', icon:'🏛️', nep:'Policy document — intent only', board:'Exam board — marks-focused', gita:'Complete Thinking System — ready to deploy', tag:'LIVE',
          detail:'NEP 2020 is India\'s education policy that sets the vision for holistic learning. CBSE is an exam board that implements curriculum. GITA is different — it is a structured, classroom-ready Thinking System that can be implemented on day one, in every school, from Nursery to Class 12.' },
        { aspect:'Thinking Start', icon:'🌱', nep:'Foundation Stage mentioned (3–8 yrs)', board:'Competency questions from Class 9', gita:'Structured thinking from Nursery', tag:'EARLY',
          detail:'NEP mentions the importance of early thinking development but leaves implementation open. CBSE introduces competency-based questions only from Class 9. GITA starts structured thinking from Nursery — when a child\'s curiosity is strongest and easiest to channel. This 10-year head start creates compounding thinking ability.' },
        { aspect:'Curriculum', icon:'📐', nep:'Framework given, schools implement', board:'Subject syllabus, thinking secondary', gita:'Class-by-class, skill-by-skill map', tag:'READY',
          detail:'GITA provides a complete, grade-wise curriculum map — each class has specific thinking skills, activities, and examples. No extra design needed by schools. It plugs into any existing timetable.' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'Stated as goal, no structured method', board:'Case studies in select subjects', gita:'6 Thinking Hats, First Principles, Cognitive Biases', tag:'DEEP',
          detail:'GITA uses globally proven frameworks: De Bono\'s 6 Thinking Hats (Class 5), First Principles Thinking (Class 9–12), Cognitive Biases (Class 8), Argument Mapping (Class 8), Socratic Questioning (Class 7). Each framework is age-appropriate and subject-integrated.' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital literacy mentioned', board:'Computer Science as a subject', gita:'AI-proof: Creative, Critical & Systems Thinking', tag:'FUTURE',
          detail:'CS as a subject teaches how to use technology. GITA teaches how to think — which is what AI cannot replace. Creative thinking, ethical reasoning, systems thinking, and meta-cognition are the skills that will remain human jobs well beyond 2030.' },
        { aspect:'Assessment', icon:'📊', nep:'Holistic assessment suggested, unclear', board:'Marks and grade based', gita:'Thinking Journal, Portfolio, Thinking Audit', tag:'REAL',
          detail:'GITA\'s assessment doesn\'t test memory — it tracks thinking growth. Thinking Journal (from Class 5): daily reflection logs. Portfolio: collection of thinking work over time. Thinking Audit (from Class 8): structured self-assessment of reasoning quality, biases, and decision patterns.' },
        { aspect:'Meta-Cognition', icon:'🔮', nep:'Barely mentioned', board:'Not addressed', gita:'Core Class 12 skill — Thinking about Thinking', tag:'UNIQUE',
          detail:'Meta-cognition — the ability to think about your own thinking — is one of the highest-order cognitive skills. Research shows it\'s the single strongest predictor of academic and professional success. GITA dedicates Class 12 to mastering it. No other Indian curriculum does this.' },
      ],
      hi: [
        { aspect:'स्वरूप', icon:'🏛️', nep:'Policy Document — सिर्फ इरादा', board:'Exam Board — marks पर focus', gita:'पूरा Thinking System — deploy के लिए तैयार', tag:'LIVE',
          detail:'NEP 2020 भारत की शिक्षा नीति है जो holistic learning का vision देती है। CBSE एक exam board है। GITA इनसे अलग है — यह एक structured, classroom-ready Thinking System है जो Nursery से Class 12 तक हर school में day one से implement हो सकता है।' },
        { aspect:'Thinking शुरुआत', icon:'🌱', nep:'Foundation Stage का mention (3–8 वर्ष)', board:'Class 9 से Competency questions', gita:'Nursery से Structured Thinking', tag:'EARLY',
          detail:'NEP early thinking का महत्व बताती है लेकिन implementation open छोड़ती है। CBSE Class 9 से competency questions introduce करता है। GITA Nursery से structured thinking शुरू करता है — जब बच्चे की curiosity सबसे strong होती है। यह 10 साल की head start compounding thinking ability बनाती है।' },
        { aspect:'Curriculum', icon:'📐', nep:'सिर्फ Framework, implementation schools पर', board:'Subject syllabus, thinking secondary', gita:'Class-by-class, skill-by-skill map', tag:'READY',
          detail:'GITA एक complete, grade-wise curriculum map देता है — हर class में specific thinking skills, activities और examples हैं। Schools को अलग से कुछ design नहीं करना। किसी भी existing timetable में plug हो जाता है।' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'Goal है, structured method नहीं', board:'कुछ subjects में case studies', gita:'6 Thinking Hats, First Principles, Cognitive Biases', tag:'DEEP',
          detail:'GITA globally proven frameworks use करता है: De Bono\'s 6 Thinking Hats (Class 5), First Principles Thinking (Class 9–12), Cognitive Biases (Class 8), Argument Mapping (Class 8), Socratic Questioning (Class 7)। हर framework age-appropriate और subject-integrated है।' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital literacy का mention', board:'Computer Science as subject', gita:'AI-proof: Creative, Critical & Systems Thinking', tag:'FUTURE',
          detail:'CS subject technology use करना सिखाता है। GITA thinking सिखाता है — जो AI replace नहीं कर सकता। Creative thinking, ethical reasoning, systems thinking और meta-cognition वो skills हैं जो 2030 के बाद भी human jobs रहेंगी।' },
        { aspect:'मूल्यांकन', icon:'📊', nep:'Holistic की बात, method unclear', board:'Marks और grades', gita:'Thinking Journal, Portfolio, Thinking Audit', tag:'REAL',
          detail:'GITA का assessment memory test नहीं करता — thinking growth track करता है। Thinking Journal (Class 5 से): daily reflection logs। Portfolio: समय के साथ thinking work का collection। Thinking Audit (Class 8 से): reasoning quality, biases और decision patterns का structured self-assessment।' },
        { aspect:'Meta-Cognition', icon:'🔮', nep:'Barely mentioned', board:'Not addressed', gita:'Class 12 की core skill — अपनी सोच के बारे में सोचना', tag:'UNIQUE',
          detail:'Meta-cognition — अपनी सोच के बारे में सोचने की क्षमता — highest-order cognitive skills में से एक है। Research दिखाता है कि यह academic और professional success का सबसे strong predictor है। GITA Class 12 में इसे master करने के लिए dedicated है। कोई दूसरा Indian curriculum यह नहीं करता।' },
      ],
    },
    cambridge: {
      en: [
        { aspect:'Nature', icon:'🏛️', nep:'Rigorous academic curriculum', board:'Strong international assessment', gita:'Thinking OS beneath every subject', tag:'LIVE', detail:'Cambridge provides world-class academic content. GITA provides the thinking infrastructure that makes students better at everything Cambridge demands — critical analysis, extended essays, independent research.' },
        { aspect:'Thinking Start', icon:'🌱', nep:'AS/A Level Critical Thinking', board:'TOK in IB — senior years only', gita:'Structured thinking from Early Years (age 3)', tag:'EARLY', detail:'Theory of Knowledge (TOK) in IB begins at age 16. Cambridge\'s explicit critical thinking is at AS/A Level. GITA begins at age 3 — by the time students reach Cambridge senior years, thinking is automatic, not taught.' },
        { aspect:'Curriculum', icon:'📐', nep:'Subject-deep, thinking implicit', board:'TOK philosophical, not applied', gita:'Applied thinking tools, every class', tag:'READY', detail:'Cambridge teaches thinking through subjects. GITA teaches thinking as a subject. The difference: Cambridge students think about Physics — GITA students think about thinking in Physics. One is content, the other is meta.' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'Embedded in English & GP', board:'TOK — Theory of Knowledge module', gita:'Dedicated: 6 Hats, First Principles, Argument Mapping', tag:'DEEP', detail:'Cambridge\'s TOK is philosophical and evaluative. GITA\'s tools are practical and applied — First Principles for problem-solving, 6 Hats for team decisions, Argument Mapping for essay structure. These complement Cambridge beautifully.' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital fluency in curriculum', board:'Not explicitly addressed', gita:'AI-proof skills woven into every stage', tag:'FUTURE', detail:'The Cambridge student of 2030 will work alongside AI tools. GITA ensures they direct those tools — through Systems Thinking, Ethical Reasoning, and Creative Problem Solving that AI cannot replicate.' },
        { aspect:'Assessment', icon:'📊', nep:'Rigorous exams + portfolios', board:'IB internal assessments', gita:'Thinking Journal, Portfolio, Thinking Audit', tag:'REAL', detail:'GITA\'s Thinking Journal and Portfolio align beautifully with Cambridge\'s emphasis on independent thinking and extended essays. The Thinking Audit from Class 8 mirrors the reflective practice Cambridge universities value in applicants.' },
        { aspect:'Global Standard', icon:'🌍', nep:'UK & international recognition', board:'Global university recognition', gita:'21st Century Thinking Standard', tag:'UNIQUE', detail:'While Cambridge is recognised globally for academic excellence, GITA positions your school at the frontier of 21st century skills — the combination that top universities worldwide increasingly look for beyond grades.' },
      ],
      hi: [
        { aspect:'स्वरूप', icon:'🏛️', nep:'Rigorous academic curriculum', board:'Strong international assessment', gita:'हर subject के नीचे का Thinking OS', tag:'LIVE', detail:'Cambridge world-class academic content देता है। GITA वो thinking infrastructure देता है जो students को Cambridge की हर demand में बेहतर बनाती है।' },
        { aspect:'Thinking शुरुआत', icon:'🌱', nep:'AS/A Level में Critical Thinking', board:'IB में TOK — सिर्फ senior years', gita:'Early Years (3 साल) से Structured Thinking', tag:'EARLY', detail:'IB में Theory of Knowledge (TOK) 16 साल पर शुरू होती है। GITA 3 साल पर शुरू होता है — Cambridge senior years तक thinking automatic हो जाती है।' },
        { aspect:'Curriculum', icon:'📐', nep:'Subject-deep, thinking implicit', board:'TOK philosophical, applied नहीं', gita:'हर class में Applied thinking tools', tag:'READY', detail:'Cambridge subjects के through thinking सिखाता है। GITA thinking को एक subject की तरह सिखाता है। यही fundamental difference है।' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'English & GP में embedded', board:'TOK — Theory of Knowledge', gita:'Dedicated: 6 Hats, First Principles, Argument Mapping', tag:'DEEP', detail:'Cambridge का TOK philosophical और evaluative है। GITA के tools practical और applied हैं — First Principles problem-solving के लिए, 6 Hats team decisions के लिए।' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital fluency in curriculum', board:'Explicitly addressed नहीं', gita:'हर stage में AI-proof skills', tag:'FUTURE', detail:'2030 का Cambridge student AI tools के साथ काम करेगा। GITA ensure करता है कि वो उन tools को direct करे — Systems Thinking, Ethical Reasoning और Creative Problem Solving के through।' },
        { aspect:'मूल्यांकन', icon:'📊', nep:'Rigorous exams + portfolios', board:'IB internal assessments', gita:'Thinking Journal, Portfolio, Thinking Audit', tag:'REAL', detail:'GITA का Thinking Journal और Portfolio Cambridge के independent thinking emphasis के साथ perfectly align होते हैं।' },
        { aspect:'Global Standard', icon:'🌍', nep:'UK & international recognition', board:'Global university recognition', gita:'21st Century Thinking Standard', tag:'UNIQUE', detail:'Cambridge academic excellence के लिए globally recognised है। GITA आपके school को 21st century skills के frontier पर रखता है।' },
      ],
    },
    rbse: {
      en: [
        { aspect:'Nature', icon:'🏛️', nep:'Policy document — intent only', board:'State board — curriculum focused', gita:'Complete Thinking System — ready to deploy', tag:'LIVE', detail:'RBSE provides a strong traditional curriculum for Rajasthan. GITA complements it by adding the thinking skills layer that prepares students for competitive exams, jobs, and life beyond the classroom.' },
        { aspect:'Thinking Start', icon:'🌱', nep:'Foundation Stage mentioned', board:'Not explicitly addressed', gita:'Structured thinking from Nursery', tag:'EARLY', detail:'RBSE\'s traditional curriculum does not explicitly address thinking skill development. GITA fills this gap — starting from Nursery, channeling the natural curiosity every child has, and building structured thinking year by year.' },
        { aspect:'Curriculum', icon:'📐', nep:'Framework only', board:'Traditional subject syllabus', gita:'Skill-by-skill, class-by-class map', tag:'READY', detail:'GITA provides a complete map that works alongside RBSE\'s existing syllabus. No replacement needed — GITA enriches every RBSE lesson with thinking skills, making content easier to understand and remember.' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'Goal, no method', board:'Not in regular curriculum', gita:'6 Hats, First Principles, Problem Solving — structured', tag:'DEEP', detail:'RBSE students who learn structured critical thinking perform significantly better in competitive exams like Rajasthan Board toppers, JEE, NEET, and UPSC — because these tests reward reasoning, not just memory.' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital literacy mentioned', board:'Limited coverage', gita:'Future-proof skills for every student', tag:'FUTURE', detail:'Rural and semi-urban RBSE students deserve the same future-readiness as urban students. GITA ensures that every child — regardless of school location — develops the thinking skills the AI era demands.' },
        { aspect:'Assessment', icon:'📊', nep:'Holistic suggested', board:'Exam and marks based', gita:'Thinking Journal, Project, Thinking Audit', tag:'REAL', detail:'GITA\'s assessment tools are designed to work even in resource-limited schools. Simple Thinking Journals, oral discussion assessments, and project-based work — all practical for RBSE schools.' },
        { aspect:'Equal Access', icon:'🌱', nep:'Equity in education mentioned', board:'Same curriculum statewide', gita:'World-class thinking for every child', tag:'UNIQUE', detail:'Every child in Rajasthan — in a village school or a city school — deserves access to structured thinking education. GITA makes this possible without expensive infrastructure or technology requirements.' },
      ],
      hi: [
        { aspect:'स्वरूप', icon:'🏛️', nep:'Policy Document — सिर्फ इरादा', board:'State Board — curriculum focused', gita:'पूरा Thinking System — deploy के लिए तैयार', tag:'LIVE', detail:'RBSE राजस्थान के लिए एक मज़बूत traditional curriculum देता है। GITA इसे complement करता है — thinking skills जोड़कर जो बच्चों को competitive exams, jobs और classroom के बाहर की ज़िंदगी के लिए तैयार करती हैं।' },
        { aspect:'Thinking शुरुआत', icon:'🌱', nep:'Foundation Stage का mention', board:'Explicitly addressed नहीं', gita:'Nursery से Structured Thinking', tag:'EARLY', detail:'RBSE का traditional curriculum thinking skill development को explicitly address नहीं करता। GITA यह gap भरता है — Nursery से शुरू होकर, हर बच्चे की natural curiosity को channel करके।' },
        { aspect:'Curriculum', icon:'📐', nep:'सिर्फ Framework', board:'Traditional subject syllabus', gita:'Skill-by-skill, class-by-class map', tag:'READY', detail:'GITA RBSE के existing syllabus के साथ काम करता है। कोई replacement नहीं — GITA हर RBSE lesson को thinking skills से enrich करता है।' },
        { aspect:'Critical Thinking', icon:'🧠', nep:'Goal है, method नहीं', board:'Regular curriculum में नहीं', gita:'6 Hats, First Principles, Problem Solving — structured', tag:'DEEP', detail:'Structured critical thinking सीखने वाले RBSE students competitive exams में significantly better perform करते हैं — JEE, NEET, UPSC — क्योंकि ये tests reasoning reward करते हैं, सिर्फ memory नहीं।' },
        { aspect:'AI-Readiness', icon:'🤖', nep:'Digital literacy का mention', board:'Limited coverage', gita:'हर बच्चे के लिए future-proof skills', tag:'FUTURE', detail:'ग्रामीण और कस्बों के RBSE students शहरी students जितनी future-readiness deserve करते हैं। GITA ensure करता है कि हर बच्चा — school location चाहे जो हो — AI युग की thinking skills develop करे।' },
        { aspect:'मूल्यांकन', icon:'📊', nep:'Holistic की बात', board:'Exam और marks based', gita:'Thinking Journal, Project, Thinking Audit', tag:'REAL', detail:'GITA के assessment tools resource-limited schools में भी काम करने के लिए design किए गए हैं। Simple Thinking Journals, oral discussions, project-based work — सब RBSE schools के लिए practical।' },
        { aspect:'समान अवसर', icon:'🌱', nep:'Equity in education mentioned', board:'Same curriculum statewide', gita:'हर बच्चे के लिए world-class thinking', tag:'UNIQUE', detail:'राजस्थान का हर बच्चा — गाँव के school में हो या शहर में — structured thinking education का हकदार है। GITA यह बिना expensive infrastructure के possible बनाता है।' },
      ],
    },
  },

  // ── PITCH CARDS ──
  pitch: {
    cbse: {
      en: [
        { icon:'🧠', hi:true, h:'The Next Step Beyond NEP', p:'NEP gave the framework, GITA built the classroom-ready system. No extra design work for schools.', detail:'NEP 2020 envisions critical and creative thinking as core educational outcomes. But NEP is a policy — not a product. GITA is the product. It translates NEP\'s vision into a complete, grade-wise, skill-by-skill curriculum that any CBSE school can implement immediately, without hiring consultants or redesigning their timetable.' },
        { icon:'🤖', hi:false, h:'Students Won\'t Fear AI', p:'AI does what memory does. What thinking does — GITA students will do.', detail:'ChatGPT can write essays. Calculators do math. AI can retrieve any fact instantly. What AI cannot do: think originally, reason ethically, solve novel problems, make values-based decisions. GITA specifically builds these AI-proof skills — from creative thinking in Class 4 to ethical reasoning in Class 8 to meta-cognition in Class 12.' },
        { icon:'🏆', hi:false, h:'School Brand & Identity', p:'"Thinking School" makes your institution stand out to parents and students.', detail:'In an era where every school offers the same subjects and similar facilities, becoming a "Thinking School" is a genuine differentiator. Parents seeking quality education for their children will choose a school that explicitly develops thinking skills. GITA gives your school a credible, distinctive identity.' },
        { icon:'📐', hi:false, h:'Zero Extra Periods Needed', p:'Integrates into existing subjects — Math, English, Science — no new slots.', detail:'GITA is not a standalone subject requiring a new timetable slot. It is a thinking lens applied to every existing subject. Math class becomes a logic and pattern thinking session. English becomes perspective-taking and argument-building. Science becomes hypothesis and systems thinking. Same periods, transformative depth.' },
        { icon:'🌱', hi:false, h:'Starts from Nursery', p:'Channel natural curiosity before it fades. 10-year compound effect.', detail:'Research shows that a child\'s natural curiosity peaks at ages 4–6 and begins to decline with traditional schooling. GITA reverses this — by making curiosity, questioning, and exploration the foundations of learning from day one. Students who start at Nursery reach Class 12 as natural, confident thinkers.' },
        { icon:'📈', hi:true, h:'Results That Are Visible', p:'Better board results, better competitive exam performance, better career outcomes.', detail:'Studies across 23 countries show that students who receive explicit thinking skill instruction score 15–20% higher in reasoning-based assessments, show greater academic resilience, and report higher career satisfaction. GITA brings this evidence-based approach to every CBSE school.' },
      ],
      hi: [
        { icon:'🧠', hi:true, h:'NEP की अगली सीढ़ी', p:'NEP ने framework दिया, GITA ने classroom-ready system बनाया।', detail:'NEP 2020 critical और creative thinking को core educational outcomes के रूप में envision करती है। लेकिन NEP एक policy है — product नहीं। GITA वो product है। यह NEP के vision को एक complete, grade-wise curriculum में translate करता है जो कोई भी CBSE school immediately implement कर सकता है।' },
        { icon:'🤖', hi:false, h:'AI से नहीं डरेंगे बच्चे', p:'AI याद करने का काम करेगा। सोचने का काम GITA के बच्चे करेंगे।', detail:'ChatGPT essays लिख सकता है। Calculators math करते हैं। AI कोई भी fact instantly retrieve कर सकता है। AI क्या नहीं कर सकता: originally सोचना, ethically reason करना, novel problems solve करना। GITA specifically यही AI-proof skills बनाता है।' },
        { icon:'🏆', hi:false, h:'School की Brand और पहचान', p:'"Thinking School" आपकी institution को parents की नज़र में अलग बनाता है।', detail:'जब हर school same subjects और similar facilities offer करता है — "Thinking School" बनना genuine differentiator है। Parents अपने बच्चों के लिए वो school choose करेंगे जो explicitly thinking skills develop करे।' },
        { icon:'📐', hi:false, h:'कोई Extra Period नहीं', p:'Math, English, Science — existing subjects में integrate होता है।', detail:'GITA एक standalone subject नहीं है जिसे नया timetable slot चाहिए। यह एक thinking lens है जो हर existing subject पर apply होता है। Same periods, transformative depth।' },
        { icon:'🌱', hi:false, h:'Nursery से शुरुआत', p:'Natural curiosity को channel करें — 10 साल का compound effect।', detail:'Research दिखाता है कि बच्चे की natural curiosity 4–6 साल पर peak होती है। GITA इसे reverse करता है — curiosity, questioning और exploration को day one से learning का foundation बनाकर।' },
        { icon:'📈', hi:true, h:'Results जो दिखते हैं', p:'Better board results, better competitive exam performance।', detail:'23 देशों की studies दिखाती हैं कि explicit thinking skill instruction पाने वाले students reasoning-based assessments में 15–20% higher score करते हैं।' },
      ],
    },
    cambridge: {
      en: [
        { icon:'🌍', hi:true, h:'Global Thinking Standards', p:'First Principles, Systems Thinking, Mental Models — for every age.', detail:'GITA brings the same thinking frameworks used at Harvard Business School, McKinsey, and leading innovation labs — structured for children from age 3. Your Cambridge students graduate with both academic excellence and world-class thinking methodology.' },
        { icon:'🤖', hi:false, h:'Students Direct AI, Not Follow It', p:'GITA students don\'t use AI — they lead it.', detail:'In Cambridge classrooms of 2030, AI will be a constant presence. GITA ensures your students are the ones directing, evaluating, and improving AI outputs — through critical thinking, ethical reasoning, and creative problem-solving that AI cannot replicate.' },
        { icon:'🏆', hi:false, h:'International Benchmark', p:'Position your school at the frontier of 21st century education.', detail:'Combining Cambridge academic rigour with GITA thinking skills creates a unique educational profile — one that top universities worldwide increasingly value. GITA-trained students demonstrate the independent thinking and intellectual curiosity Oxford, MIT, and Stanford actively seek.' },
        { icon:'📐', hi:false, h:'Complements Cambridge Perfectly', p:'Thinking skills deepen understanding of every Cambridge subject.', detail:'GITA doesn\'t compete with Cambridge — it multiplies its value. First Principles thinking deepens Physics understanding. Argument Mapping strengthens English essays. Systems Thinking enriches Economics and Geography. Every Cambridge subject benefits from a structured thinking lens.' },
        { icon:'🌱', hi:false, h:'From Early Years to A-Level', p:'TOK starts at 16. GITA starts at 3. 13-year advantage.', detail:'By the time GITA students reach Cambridge A-Levels, they have 13 years of structured thinking practice. TOK no longer introduces a new concept — it refines an already-developed skill. Cambridge performance improves naturally.' },
        { icon:'📈', hi:true, h:'University-Ready Minds', p:'Oxford, Cambridge, MIT value thinkers. GITA builds that profile early.', detail:'Leading universities have shifted from pure grade evaluation to holistic assessment of thinking ability, intellectual curiosity, and independent reasoning. GITA builds this profile systematically from Early Years — giving your students an authentic, evidenced thinking portfolio by application time.' },
      ],
      hi: [
        { icon:'🌍', hi:true, h:'Global Thinking Standards', p:'First Principles, Systems Thinking, Mental Models — हर उम्र के लिए।', detail:'GITA वो thinking frameworks लाता है जो Harvard Business School, McKinsey और leading innovation labs में use होते हैं — 3 साल से structured। आपके Cambridge students academic excellence और world-class thinking methodology दोनों के साथ graduate होते हैं।' },
        { icon:'🤖', hi:false, h:'Students AI को Follow नहीं, Lead करते हैं', p:'GITA students AI use नहीं करते — वो उसे direct करते हैं।', detail:'2030 के Cambridge classrooms में AI हमेशा present रहेगा। GITA ensure करता है कि आपके students वो हों जो AI outputs को direct, evaluate और improve करें।' },
        { icon:'🏆', hi:false, h:'International Benchmark', p:'अपने school को 21st century education के frontier पर रखें।', detail:'Cambridge academic rigour और GITA thinking skills का combination एक unique educational profile बनाता है जो top universities worldwide increasingly value करती हैं।' },
        { icon:'📐', hi:false, h:'Cambridge को Perfectly Complement करता है', p:'Thinking skills हर Cambridge subject की understanding गहरी करती हैं।', detail:'GITA Cambridge से compete नहीं करता — इसकी value multiply करता है। First Principles Physics को गहरा करता है। Argument Mapping English essays को मज़बूत करता है।' },
        { icon:'🌱', hi:false, h:'Early Years से A-Level तक', p:'TOK 16 पर शुरू होती है। GITA 3 पर। 13 साल का advantage।', detail:'जब GITA students Cambridge A-Levels तक पहुँचते हैं, उनके पास 13 साल की structured thinking practice होती है। TOK कोई नया concept introduce नहीं करती — एक already-developed skill को refine करती है।' },
        { icon:'📈', hi:true, h:'University-Ready Minds', p:'Oxford, Cambridge, MIT thinkers को value करते हैं।', detail:'Leading universities pure grade evaluation से holistic assessment की तरफ shift हो गई हैं। GITA यह profile systematically Early Years से बनाता है।' },
      ],
    },
    rbse: {
      en: [
        { icon:'🧠', hi:true, h:'Equal Right to Think', p:'Every child — village or city — deserves structured thinking education.', detail:'Currently, structured thinking education is primarily available in premium urban schools. GITA democratises this — making world-class thinking skills accessible to every RBSE school, whether in Jaipur or a village in Barmer. The child\'s location should not determine their thinking capability.' },
        { icon:'🤖', hi:false, h:'Future-Ready from Any Background', p:'GITA students don\'t fear the future — they\'re prepared for it.', detail:'The jobs that will exist in 2035 — many of which don\'t exist today — will require adaptive thinking, creative problem-solving, and ethical reasoning. GITA ensures RBSE students develop these skills, regardless of whether they\'re from an urban or rural school.' },
        { icon:'🏆', hi:false, h:'School Distinction', p:'"Thinking School" elevates your school in the community.', detail:'In Rajasthan, where school choice is increasing, becoming a "Thinking School" is a meaningful differentiator. Parents see GITA as evidence that a school genuinely invests in children\'s futures — not just exam results.' },
        { icon:'📐', hi:false, h:'No Extra Burden', p:'Works within existing RBSE syllabus — no new periods needed.', detail:'GITA integrates into existing RBSE subjects. Hindi class becomes perspective-taking and narrative thinking. Math becomes logical reasoning and pattern recognition. Science becomes hypothesis and cause-effect thinking. Same syllabus, transformative depth.' },
        { icon:'🌱', hi:false, h:'Nursery to Class 12', p:'10 years of thinking practice creates lifelong thinkers.', detail:'GITA students who start at Nursery reach Class 12 with 12 years of structured thinking practice. This directly improves RBSE board results, competitive exam performance (Rajasthan Board toppers, JEE, NEET, UPSC), and career readiness.' },
        { icon:'📈', hi:true, h:'Visible Results', p:'Better board results, competitive exam performance, life skills.', detail:'RBSE students who develop structured thinking skills show measurable improvement in reasoning-based questions that appear in board exams and competitive tests. Beyond marks, they make better decisions, communicate more effectively, and adapt more readily to change.' },
      ],
      hi: [
        { icon:'🧠', hi:true, h:'सोचने का समान अधिकार', p:'हर बच्चा — गाँव हो या शहर — structured thinking education deserve करता है।', detail:'अभी structured thinking education mainly premium urban schools में available है। GITA इसे democratise करता है — हर RBSE school तक world-class thinking skills पहुँचाता है, चाहे जयपुर हो या बाड़मेर का गाँव।' },
        { icon:'🤖', hi:false, h:'किसी भी Background से Future-Ready', p:'GITA students भविष्य से नहीं डरते — वो उसके लिए तैयार हैं।', detail:'2035 में जो jobs होंगी — जिनमें से कई आज exist नहीं करतीं — उन्हें adaptive thinking, creative problem-solving और ethical reasoning चाहिए होगी। GITA ensure करता है कि RBSE students यह skills develop करें।' },
        { icon:'🏆', hi:false, h:'School की पहचान', p:'"Thinking School" आपके school को community में ऊँचा उठाता है।', detail:'राजस्थान में, जहाँ school choice बढ़ रही है, "Thinking School" बनना meaningful differentiator है। Parents GITA को evidence के रूप में देखते हैं कि school genuinely बच्चों के भविष्य में invest करता है।' },
        { icon:'📐', hi:false, h:'कोई अतिरिक्त बोझ नहीं', p:'RBSE syllabus के अंदर काम करता है — नया period नहीं चाहिए।', detail:'GITA existing RBSE subjects में integrate होता है। Hindi class perspective-taking और narrative thinking बन जाती है। Math logical reasoning और pattern recognition बन जाती है। Same syllabus, transformative depth।' },
        { icon:'🌱', hi:false, h:'Nursery से Class 12', p:'10 साल की thinking practice lifelong thinkers बनाती है।', detail:'Nursery से शुरू होने वाले GITA students Class 12 तक 12 साल की structured thinking practice के साथ पहुँचते हैं। इससे directly RBSE board results, competitive exams (JEE, NEET, UPSC) और career readiness improve होती है।' },
        { icon:'📈', hi:true, h:'दिखने वाले Results', p:'Better board results, competitive exam performance, life skills।', detail:'Structured thinking skills develop करने वाले RBSE students board exams और competitive tests में reasoning-based questions में measurable improvement दिखाते हैं।' },
      ],
    },
  },

  // ── STAGES ──
  stages: [
    { id:'s1', emoji:'🌱', color:'#1A6B3A', name:'Seed Stage', en_cls:'Nursery – KG | Age 3–5', hi_cls:'Nursery – KG | उम्र 3–5',
      en_focus:'Celebrate Curiosity', hi_focus:'Curiosity को Celebrate करो',
      chips:['Wonder & Curiosity','5 Senses Observation','Sorting & Grouping','Storytelling Logic','"What If?" Thinking'],
      en_detail:'At this stage, the child\'s brain is at its most plastic — forming connections at the fastest rate of their entire life. GITA\'s Seed Stage doesn\'t "teach" thinking — it protects the natural thinking that already exists.\n\n🌱 Wonder & Curiosity: Every "Why?" is welcomed, not deflected. Teachers are trained to say "What do you think?" before giving answers.\n\n👁️ 5 Senses Walk: Weekly outdoor observation walks where children describe what they see, hear, smell, touch — building sensory thinking vocabulary.\n\n📦 Sorting & Grouping: Blocks, leaves, buttons sorted by colour, size, shape — the foundation of categorical thinking.\n\n📖 Storytelling Logic: Picture cards arranged in sequence — "first this happened, then...?" — building narrative and causal thinking.\n\n💭 What If? Friday: Every week ends with an imaginative question. "What if rain was purple?" No wrong answers — ever.',
      hi_detail:'इस stage में बच्चे का brain सबसे ज़्यादा plastic होता है — पूरी ज़िंदगी की सबसे fast rate पर connections बना रहा होता है। GITA का Seed Stage thinking "सिखाता" नहीं — यह उस natural thinking को protect करता है जो पहले से exist करती है।\n\n🌱 Wonder & Curiosity: हर "क्यों?" को welcome किया जाता है। Teachers को "तुम क्या सोचते हो?" कहना सिखाया जाता है।\n\n👁️ 5 Senses Walk: Weekly outdoor observation walks जहाँ बच्चे describe करते हैं — sensory thinking vocabulary build होती है।\n\n📦 Sorting & Grouping: Blocks, पत्तियाँ, buttons color, size, shape से sort करना — categorical thinking की नींव।\n\n💭 What If? Friday: हर हफ्ते एक imaginative question। "अगर बारिश purple होती तो?" कोई जवाब गलत नहीं — कभी नहीं।' },
    { id:'s2', emoji:'🌿', color:'#1E5BA0', name:'Root Stage', en_cls:'Class 1–3 | Age 6–8', hi_cls:'Class 1–3 | उम्र 6–8',
      en_focus:'Observe, Connect, Question', hi_focus:'देखो, जोड़ो, पूछो',
      chips:['Observation Skills','Question Making','Cause & Effect','Pattern Recognition','Basic Inference','Mind Mapping'],
      en_detail:'The Root Stage builds the foundational thinking structures that everything else grows from. Children at this age are developing logical thinking and can begin to see patterns and connections.\n\n🔍 Detective Game (Class 1): 5 things changed in the classroom — find them. Builds sharp observation and attention to detail.\n\n❓ 3 Questions Rule (Class 1): Every lesson ends with students writing 3 questions about what they just learned. Retrains the brain from passive receiving to active questioning.\n\n⚡ Because & So (Class 2): "It rained, because... / so..." — students complete chains of cause and effect. Applied to science, social studies, and daily life.\n\n🔢 Pattern Hunting (Class 2): Number patterns, colour sequences, nature patterns — "What\'s the rule?" Not just finding the answer, but naming the rule.\n\n🗺️ Mind Mapping (Class 3): First mind maps — a central topic with branches. "TREE" → fruit, shade, oxygen, wood, birds. Visual thinking foundation.',
      hi_detail:'Root Stage वो foundational thinking structures बनाता है जिनसे बाकी सब बढ़ता है। इस उम्र में बच्चे logical thinking develop कर रहे होते हैं।\n\n🔍 Detective Game (Class 1): Classroom में 5 चीज़ें बदली गईं — ढूंढो। Sharp observation बनाता है।\n\n❓ 3 Questions Rule (Class 1): हर lesson के बाद 3 सवाल लिखो। Brain को passive receiving से active questioning की तरफ retrain करता है।\n\n⚡ क्योंकि और इसलिए (Class 2): "बारिश हुई, क्योंकि... / इसलिए..." — cause और effect की chains। Science, Social Studies और daily life पर apply।\n\n🗺️ Mind Mapping (Class 3): पहले mind maps — एक central topic से branches। Visual thinking की नींव।' },
    { id:'s3', emoji:'🌳', color:'#B45309', name:'Trunk Stage', en_cls:'Class 4–6 | Age 9–11', hi_cls:'Class 4–6 | उम्र 9–11',
      en_focus:'Golden Window — Time to Give Tools', hi_focus:'Golden Window — Tools देने का समय',
      chips:['SCAMPER','6 Thinking Hats','Lateral Thinking','Analogical Thinking','Systems Thinking','Design Thinking'],
      en_detail:'This is GITA\'s Golden Window — the stage where abstract thinking begins and structured tools have the most dramatic impact. Children here are ready for sophisticated frameworks.\n\n🔧 SCAMPER (Class 4): Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Reverse. "Take a pencil — SCAMPER it into something new." Invention thinking.\n\n🎩 6 Thinking Hats (Class 5): De Bono\'s world-famous framework. White (facts), Red (feelings), Black (caution), Yellow (optimism), Green (creativity), Blue (process). "Should school bags be lighter?" — think with all 6 hats.\n\n🔀 Lateral Thinking Puzzles (Class 5): Problems with surprising solutions that require breaking assumptions. Trains the brain to escape mental ruts.\n\n🔗 Analogical Thinking (Class 5): "The brain is like a computer because..." Finding deep structural similarities across different domains.\n\n⚙️ Systems Thinking (Class 6): "A new factory opened" → trace all the effects: jobs, traffic, pollution, economy, community. Seeing the whole picture.',
      hi_detail:'यह GITA का Golden Window है — वो stage जहाँ abstract thinking शुरू होती है और structured tools का सबसे dramatic impact होता है।\n\n🔧 SCAMPER (Class 4): Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Reverse। "Pencil को SCAMPER करो — कुछ नया बनाओ।" Invention thinking।\n\n🎩 6 Thinking Hats (Class 5): De Bono का world-famous framework। White (facts), Red (feelings), Black (caution), Yellow (optimism), Green (creativity), Blue (process)।\n\n⚙️ Systems Thinking (Class 6): "एक factory खुली" → सभी effects trace करो: jobs, traffic, pollution, economy। पूरी picture देखना।' },
    { id:'s4', emoji:'🌲', color:'#6D28D9', name:'Branch Stage', en_cls:'Class 7–9 | Age 12–14', hi_cls:'Class 7–9 | उम्र 12–14',
      en_focus:'Critical & Analytical Depth', hi_focus:'Critical और Analytical गहराई',
      chips:['Critical Thinking','Logical Fallacies','Cognitive Biases','Argument Mapping','Ethical Reasoning','First Principles','Statistical Thinking'],
      en_detail:'The Branch Stage develops intellectual rigour — students learn to think about thinking, identify flaws in arguments, and reason with evidence.\n\n📰 Media Literacy (Class 7): Take a news headline. "Is this true? What\'s missing? What\'s the bias?" Students become critical consumers of information.\n\n⚠️ Logical Fallacies (Class 7): Ad Hominem, Straw Man, False Cause, Appeal to Authority — recognise them in speeches, ads, arguments.\n\n🧠 Cognitive Biases (Class 8): Confirmation Bias, Availability Heuristic, Sunk Cost Fallacy — "Find this in your own thinking this week."\n\n🗺️ Argument Mapping (Class 8): Visually map a debate — claim, evidence, warrant, counter-argument. Preparation for formal essay writing.\n\n⚖️ Ethical Dilemmas (Class 8): Trolley Problem, healthcare triage, environmental tradeoffs — structured ethical reasoning.\n\n🔬 First Principles (Class 9): "Why does a rocket cost so much?" Break it to raw materials. Elon Musk\'s SpaceX story as the introduction.',
      hi_detail:'Branch Stage intellectual rigour develop करता है — students thinking के बारे में सोचना, arguments में flaws पहचानना और evidence के साथ reason करना सीखते हैं।\n\n📰 Media Literacy (Class 7): एक news headline लो। "क्या यह सच है? क्या missing है? क्या bias है?"\n\n⚠️ Logical Fallacies (Class 7): Ad Hominem, Straw Man, False Cause — speeches, ads, arguments में पहचानो।\n\n🧠 Cognitive Biases (Class 8): Confirmation Bias, Availability Heuristic, Sunk Cost Fallacy — "इस हफ्ते अपनी खुद की thinking में ढूंढो।"\n\n🔬 First Principles (Class 9): "Rocket इतना महँगा क्यों?" Raw materials तक तोड़ो। Elon Musk की SpaceX story introduction के रूप में।' },
    { id:'s5', emoji:'🍎', color:'#9B1C1C', name:'Fruit Stage', en_cls:'Class 10–12 | Age 15–17', hi_cls:'Class 10–12 | उम्र 15–17',
      en_focus:'Real-World Application & Mastery', hi_focus:'Real-World Application और Mastery',
      chips:['First Principles Mastery','Mental Models','Decision Frameworks','Meta-Cognition','Innovation Projects','Intellectual Humility','Life Thinking Framework'],
      en_detail:'The Fruit Stage is where everything comes together. Students apply their thinking skills to real decisions, real problems, and build their personal thinking frameworks.\n\n🔭 First Principles Mastery (Class 10): "Why do I want to be an engineer?" → "What problem do I want to solve?" → "What is the most direct path to solving it?" Career thinking from fundamentals.\n\n🧰 Mental Models (Class 11): Top 20 Mental Models — Inversion, Second-Order Thinking, Occam\'s Razor, Circle of Competence, Map vs Territory. "Use 3 mental models to analyse this news story."\n\n🔁 Inversion Exercise: "How would I definitely fail my exams?" Make the list. Reverse it. Instant study strategy.\n\n🪞 Meta-Cognition (Class 12): Thinking Journal review — "Look back at decisions you made in Class 10. What biases do you see now?" Thinking about your own thinking patterns.\n\n🌱 Intellectual Humility (Class 12): Debate where you argue the opposite of what you believe. Being convinced by good evidence is strength, not weakness.\n\n🚀 6-Month Innovation Project (Class 12): Real problem → research → prototype → pitch. The capstone of 12 years of GITA.',
      hi_detail:'Fruit Stage वो है जहाँ सब कुछ एक साथ आता है। Students अपनी thinking skills को real decisions और real problems पर apply करते हैं।\n\n🔭 First Principles Mastery (Class 10): "मैं engineer क्यों बनना चाहता हूँ?" → "मैं कौन सी problem solve करना चाहता हूँ?" Career thinking fundamentals से।\n\n🧰 Mental Models (Class 11): Top 20 Mental Models — Inversion, Second-Order Thinking, Occam\'s Razor। "इस news story को 3 mental models से analyse करो।"\n\n🪞 Meta-Cognition (Class 12): Thinking Journal review — "Class 10 में लिए decisions देखो। अब कौन से biases दिखते हैं?" अपनी खुद की thinking patterns के बारे में सोचना।\n\n🚀 6-Month Innovation Project (Class 12): Real problem → research → prototype → pitch। 12 साल के GITA का capstone।' },
  ],

  // ── AI SKILLS ──
  skills: {
    safe: [
      { icon:'✦', label:'Critical Thinking', en_detail:'Critical thinking — the ability to analyse information objectively, identify assumptions, evaluate evidence, and reach reasoned conclusions — is the core skill of the knowledge economy. AI can process information faster than any human, but it cannot evaluate the quality of its own reasoning, identify its biases, or decide what questions to ask. These remain fundamentally human capabilities.', hi_detail:'Critical thinking — information को objectively analyse करने, assumptions identify करने, evidence evaluate करने और reasoned conclusions तक पहुँचने की क्षमता — knowledge economy की core skill है। AI किसी भी human से faster information process कर सकता है, लेकिन यह अपनी खुद की reasoning की quality evaluate नहीं कर सकता।' },
      { icon:'✦', label:'Creative Problem Solving', en_detail:'Creativity is not about making art — it\'s about connecting ideas across domains in ways that produce novel solutions. AI can recombine existing ideas, but it cannot experience the world, feel frustration, have intuitions, or make the unexpected leaps that come from lived human experience. GITA\'s SCAMPER, Lateral Thinking, and Innovation Project develop this uniquely human capability.', hi_detail:'Creativity art बनाने के बारे में नहीं है — यह domains में ideas को connect करने के बारे में है जो novel solutions produce करते हैं। AI existing ideas को recombine कर सकता है, लेकिन यह दुनिया experience नहीं कर सकता या lived human experience से unexpected leaps नहीं ले सकता।' },
      { icon:'✦', label:'Ethical Reasoning', en_detail:'As AI becomes more powerful, the humans who direct it must have strong ethical reasoning capabilities. Who is responsible when an AI makes a harmful decision? How do we balance efficiency with fairness? These are questions that require human ethical judgment — which GITA develops from Class 8 onwards through structured ethical dilemma work.', hi_detail:'जैसे-जैसे AI अधिक powerful होता जाता है, जो humans उसे direct करते हैं उन्हें strong ethical reasoning capabilities चाहिए। जब AI harmful decision लेता है तो कौन responsible है? GITA Class 8 से structured ethical dilemma work के through यह develop करता है।' },
      { icon:'✦', label:'Systems Thinking', en_detail:'Systems thinking — seeing how parts interact to create whole patterns — is essential for leading organisations, solving complex problems, and navigating a world where everything is interconnected. AI can model known systems, but cannot see the systems humans haven\'t yet mapped. GITA introduces systems thinking at Class 6 and develops it through Class 12.', hi_detail:'Systems thinking — यह देखना कि parts कैसे interact करके whole patterns बनाते हैं — organisations lead करने, complex problems solve करने और interconnected world navigate करने के लिए essential है। GITA Class 6 में systems thinking introduce करता है।' },
      { icon:'✦', label:'Meta-Cognition', en_detail:'Meta-cognition — thinking about your own thinking — is the highest-order cognitive skill and the strongest single predictor of academic and professional success. It allows people to identify their own biases, improve their decision-making over time, and direct their own learning. GITA dedicates Class 12 to meta-cognition mastery. No other Indian curriculum does this.', hi_detail:'Meta-cognition — अपनी खुद की thinking के बारे में सोचना — highest-order cognitive skill है और academic और professional success का strongest single predictor है। GITA Class 12 को meta-cognition mastery के लिए dedicated करता है।' },
    ],
    risk: [
      { icon:'✗', label:'Rote Memorization', en_detail:'Rote memorization — learning facts, dates, formulas by repetition — is the skill most comprehensively replaced by AI. Google can retrieve any fact in 0.3 seconds. ChatGPT can reproduce any formula or historical event. The child who spent years memorising facts is competing directly with a machine that has memorised everything. This is why GITA focuses on thinking, not remembering.', hi_detail:'Rote memorization — facts, dates, formulas को repetition से याद करना — AI द्वारा सबसे comprehensively replace होने वाली skill है। Google 0.3 seconds में कोई भी fact retrieve कर सकता है। वो बच्चा जिसने years facts याद करने में spend किए, वो directly एक ऐसी machine से compete कर रहा है जिसने सब कुछ याद कर लिया है।' },
      { icon:'✗', label:'Repetitive Analysis', en_detail:'Standard data analysis — comparing numbers, identifying trends in structured data, generating reports from templates — is now almost entirely automated. Excel macros, Power BI, and AI analytics tools do in minutes what analysts once spent days doing. The humans who remain valuable are those who know what questions to ask of the data, not those who process it.', hi_detail:'Standard data analysis — numbers compare करना, structured data में trends identify करना, templates से reports generate करना — अब almost entirely automated है। मूल्यवान वो humans हैं जो जानते हैं कि data से कौन से सवाल पूछने हैं, न कि वो जो इसे process करते हैं।' },
      { icon:'✗', label:'Information Retrieval', en_detail:'The ability to find, compile, and summarise information — once a valued professional skill — is now performed faster and more comprehensively by AI. Research assistants, paralegals doing case research, and junior analysts who primarily retrieve information are seeing their roles fundamentally change. The skill that endures is knowing what to do with information, not finding it.', hi_detail:'Information find करने, compile करने और summarise करने की ability — एक बार एक valued professional skill — अब AI द्वारा faster और more comprehensively perform की जाती है। जो skill endure करती है वो है information के साथ क्या करना है, न कि उसे ढूंढना।' },
    ],
  },

  callout: {
    en: { t:'GITA = The Future is Inevitable', b:'The school that teaches thinking today leads tomorrow.\n"Optional now — essential soon. Those who start first will always be ahead."' },
    hi: { t:'GITA = भविष्य अनिवार्य है', b:'जो school आज thinking सिखाता है, वो कल lead करता है।\n"आज optional है — कल ज़रूरी होगा। जो पहले शुरू करे, वो आगे रहे।"' },
  },
}


// ════════════════════════════════════════
//  APP STATE & RENDER ENGINE
// ════════════════════════════════════════
const RbseApp = (() => {
  let _board = 'rbse', _lang = 'en';
  let _currentCards = [], _currentIndex = 0;

  function render() {
    const b = _board, l = _lang;
    const bd = DATA.boards[b];
    const lb = DATA.labels[l];

    // Nav (null-safe)
    ['cbse','cambridge','rbse'].forEach(x => { const el = document.getElementById('nb-'+x); if(el) el.classList.toggle('active', x===b); });
    ['en','hi'].forEach(x => { const el = document.getElementById('lb-'+x); if(el) el.classList.toggle('active', x===l); });

    // ── Problem Hero (language switch) ──
    const ph = {
      en: {
        eyebrow:'The World is Changing Faster Than Our Schools',
        c1:'Jobs disappearing by 2030', c2:'New roles needing thinking skills', c3:'Schools with structured thinking curriculum',
        headline:'AI has learned to <span class="red">memorize.</span><br>It can write, code, analyze, and search.<br><span class="gold">What can it never do?</span>',
        sub:'The child studying in today\'s classroom will enter a world where 40% of current job tasks are automated. Rote learning, information retrieval, repetitive analysis — these are already AI\'s territory.',
        question:'"What are we teaching our children, if not how to think?"',
        btn:'See the Answer →',
      },
      hi: {
        eyebrow:'दुनिया हमारे schools से तेज़ बदल रही है',
        c1:'2030 तक खत्म होने वाले jobs', c2:'Thinking skills चाहने वाले नए roles', c3:'Schools में structured thinking curriculum',
        headline:'AI ने <span class="red">याद करना</span> सीख लिया।<br>वो लिख सकता है, code कर सकता है, search कर सकता है।<br><span class="gold">वो क्या नहीं कर सकता?</span>',
        sub:'आज के classroom में पढ़ने वाला बच्चा एक ऐसी दुनिया में enter करेगा जहाँ 40% current job tasks automated हैं। रटना, information retrieve करना — यह सब AI का territory है।',
        question:'"हम बच्चों को क्या सिखा रहे हैं, अगर सोचना नहीं?"',
        btn:'जवाब देखें →',
      }
    };
    const phl = ph[l];
    document.getElementById('ph-eyebrow').textContent = phl.eyebrow;
    document.getElementById('ph-c1').textContent = phl.c1;
    document.getElementById('ph-c2').textContent = phl.c2;
    document.getElementById('ph-c3').textContent = phl.c3;
    document.getElementById('ph-headline').innerHTML = phl.headline;
    document.getElementById('ph-sub').textContent = phl.sub;
    document.getElementById('ph-question').textContent = phl.question;
    document.getElementById('ph-btn').textContent = phl.btn;

    // ── GITA Intro ──
    const gi = {
      en: { label:'The Answer', fullname:'Global & Innovative Thinking Academy &nbsp;|&nbsp; Global Institute of Thinking Audit',
            stmt:'NEP 2020 gave the <strong>direction</strong> — GITA built the <strong>road.</strong><br>A complete Thinking System for every school — Nursery to Class 12.',
            pills:['Beyond NEP 2020','AI-Era Ready','Nursery to Class 12','Every Board. Every Child.'] },
      hi: { label:'जवाब', fullname:'ग्लोबल एंड इनोवेटिव थिंकिंग एकेडमी &nbsp;|&nbsp; ग्लोबल इंस्टीट्यूट ऑफ थिंकिंग ऑडिट',
            stmt:'NEP 2020 ने <strong>दिशा दी</strong> — GITA ने <strong>रास्ता बनाया।</strong><br>हर school के लिए एक पूरा Thinking System — Nursery से Class 12 तक।',
            pills:['NEP 2020 से आगे','AI-युग के लिए तैयार','Nursery से Class 12','हर Board. हर बच्चा.'] }
    };
    const gil = gi[l];
    document.getElementById('gi-label').textContent = gil.label;
    document.getElementById('gi-fullname').innerHTML = gil.fullname;
    document.getElementById('gi-stmt').innerHTML = gil.stmt;
    document.getElementById('gi-pills').innerHTML = gil.pills.map(p=>`<div class="pill">${p}</div>`).join('');

    // Hero (board-specific section)
    const badge = document.getElementById('hero-badge');
    badge.className = 'hero-board-badge ' + bd.badgeClass;
    document.getElementById('hero-badge-txt').textContent = DATA.boards[b].label;
    // Hero title — board specific
    const heroTitleEl = document.querySelector('.hero .hero-title');
    const boardName = {cbse:'CBSE', cambridge:'Cambridge', rbse:'RBSE'};
    heroTitleEl.innerHTML = `<span>${boardName[b]}</span> × GITA`;
    document.getElementById('hero-sub-label').textContent = l==='hi' ? 'आपके board के लिए GITA का पूरा plan' : 'The complete GITA plan for your board';
    document.getElementById('hero-stmt').innerHTML = DATA.hero[b][l];
    document.getElementById('hero-pills').innerHTML = DATA.pills[b][l].map(p=>`<div class="pill">${p}</div>`).join('');

    // Section labels
    document.getElementById('s1-label').textContent = lb.s1;
    document.getElementById('s1-title').textContent = lb.t1;
    document.getElementById('s1-desc').textContent  = lb.d1;
    document.getElementById('s2-label').textContent = lb.s2;
    document.getElementById('s2-title').textContent = lb.t2;
    document.getElementById('s2-desc').textContent  = lb.d2;
    document.getElementById('s3-label').textContent = lb.s3;
    document.getElementById('s3-title').textContent = lb.t3;
    document.getElementById('s3-desc').textContent  = lb.d3;
    document.getElementById('s4-label').textContent = lb.s4;
    document.getElementById('s4-title').textContent = lb.t4;
    document.getElementById('s4-desc').textContent  = lb.d4;

    // Comparison cards
    const cmpData = DATA.compare[b][l];
    document.getElementById('compare-cards').innerHTML = cmpData.map((r,i) => `
      <div class="g-card compare-card" onclick="RbseApp.openDetail('compare',${i})">
        <div class="card-icon">${r.icon}</div>
        <div class="card-title">${r.aspect}</div>
        <div class="nep-val">NEP: ${r.nep}</div>
        <div class="cbse-val">${bd.thb}: ${r.board}</div>
        <div class="gita-val">GITA: ${r.gita}</div>
        <div class="card-tag">${r.tag}</div>
        <div class="card-arrow">→</div>
      </div>`).join('');

    // Pitch cards
    const pitchData = DATA.pitch[b][l];
    document.getElementById('pitch-cards').innerHTML = pitchData.map((c,i) => `
      <div class="g-card ${c.hi?'g-card-hi':''}" onclick="RbseApp.openDetail('pitch',${i})">
        <div class="card-icon">${c.icon}</div>
        <div class="card-title">${c.h}</div>
        <div class="card-sub">${c.p}</div>
        <div class="card-arrow">→</div>
      </div>`).join('');

    // Stage cards
    document.getElementById('stage-cards').innerHTML = DATA.stages.map((s,i) => `
      <div class="g-card stage-card" onclick="RbseApp.openDetail('stage',${i})">
        <div style="font-size:28px;">${s.emoji}</div>
        <div class="stage-color-bar" style="background:${s.color};"></div>
        <div class="stage-info">
          <div class="stage-name">${s.name}</div>
          <div class="stage-class">${l==='hi'?s.hi_cls:s.en_cls}</div>
          <div class="stage-chips-preview">
            ${s.chips.slice(0,3).map(c=>`<span class="mini-chip">${c}</span>`).join('')}
            <span class="mini-chip">+${s.chips.length-3}</span>
          </div>
        </div>
        <div class="card-arrow">→</div>
      </div>`).join('');

    // Skill cards
    const safeCards = DATA.skills.safe.map((s,i)=>`
      <div class="g-card skill-card-safe" onclick="RbseApp.openDetail('skill-safe',${i})">
        <div style="font-size:22px;color:var(--gold);">${s.icon}</div>
        <div class="card-title">${s.label}</div>
        <div class="skill-status-tag safe-tag">AI-PROOF</div>
        <div class="card-arrow">→</div>
      </div>`).join('');
    const riskCards = DATA.skills.risk.map((s,i)=>`
      <div class="g-card skill-card-risk" onclick="RbseApp.openDetail('skill-risk',${i})">
        <div style="font-size:22px;color:#EF4444;">${s.icon}</div>
        <div class="card-title">${s.label}</div>
        <div class="skill-status-tag risk-tag">AT RISK</div>
        <div class="card-arrow">→</div>
      </div>`).join('');
    document.getElementById('skill-cards').innerHTML = safeCards + riskCards;

    // Callout
    const co = DATA.callout[l];
    document.getElementById('fc-title').textContent = co.t;
    document.getElementById('fc-body').innerHTML = co.b.replace('\n','<br><br><em style="color:rgba(247,243,236,0.5);">').replace('$','</em>') + '</em>';
  }

  function openDetail(type, index) {
    const b = _board, l = _lang;
    let cards, tag, title, subtitle, bodyHTML;

    if(type === 'compare') {
      cards = DATA.compare[b][l];
      const r = cards[index];
      tag = l==='hi' ? '02 — तुलना' : '02 — Comparison';
      title = r.aspect;
      subtitle = `GITA: ${r.gita}`;
      bodyHTML = `
        <div class="dp-block">
          <div class="dp-block-title">${l==='hi'?'तुलना':'Full Comparison'}</div>
          <div class="dp-compare-row"><div class="dp-compare-label">NEP</div><div class="dp-compare-val dp-nep-val">${r.nep}</div></div>
          <div class="dp-compare-row"><div class="dp-compare-label">${DATA.boards[b].thb}</div><div class="dp-compare-val dp-cbse-val">${r.board}</div></div>
          <div class="dp-compare-row"><div class="dp-compare-label">GITA</div><div class="dp-compare-val dp-gita-val">${r.gita} <span style="background:var(--gold);color:var(--ink);font-size:8px;padding:1px 5px;border-radius:3px;margin-left:4px;">${r.tag}</span></div></div>
        </div>
        <div class="dp-block">
          <div class="dp-block-title">${l==='hi'?'GITA क्यों आगे है':'Why GITA Goes Further'}</div>
          <p style="font-size:14px;color:var(--muted);line-height:1.75;">${r.detail}</p>
        </div>`;

    } else if(type === 'pitch') {
      cards = DATA.pitch[b][l];
      const c = cards[index];
      tag = l==='hi' ? '03 — क्यों GITA' : '03 — Why GITA';
      title = c.h;
      subtitle = c.p;
      bodyHTML = `
        <div class="dp-block">
          <div class="dp-block-title">${l==='hi'?'पूरी जानकारी':'In Depth'}</div>
          <p style="font-size:14px;color:var(--muted);line-height:1.75;">${c.detail}</p>
        </div>`;

    } else if(type === 'stage') {
      cards = DATA.stages;
      const s = cards[index];
      tag = l==='hi' ? '04 — कोर्स मैप' : '04 — Course Map';
      title = s.name;
      subtitle = l==='hi' ? s.hi_cls : s.en_cls;
      const detailText = (l==='hi' ? s.hi_detail : s.en_detail).split('\n').map(line =>
        line.trim() ? `<p style="font-size:14px;color:var(--muted);line-height:1.75;margin-bottom:10px;">${line}</p>` : ''
      ).join('');
      bodyHTML = `
        <div class="dp-block">
          <div class="dp-block-title">${l==='hi'?'इस Stage में क्या सीखते हैं':'What This Stage Develops'}</div>
          <div class="dp-chips">${s.chips.map(c=>`<span class="dp-chip dp-chip-gold">${c}</span>`).join('')}</div>
        </div>
        <div class="dp-block">
          <div class="dp-block-title">${l==='hi'?'Activities और Examples':'Activities & Examples'}</div>
          ${detailText}
        </div>`;

    } else if(type === 'skill-safe') {
      cards = DATA.skills.safe;
      const s = cards[index];
      tag = l==='hi' ? '05 — AI-Proof Skills' : '05 — AI-Proof Skills';
      title = s.label;
      subtitle = l==='hi' ? 'AI इसे replace नहीं कर सकता' : 'AI cannot replace this skill';
      bodyHTML = `
        <div class="dp-block">
          <div class="dp-block-title" style="color:var(--gold);">✦ AI-PROOF</div>
          <p style="font-size:14px;color:var(--muted);line-height:1.75;">${l==='hi'?s.hi_detail:s.en_detail}</p>
        </div>
        <div class="dp-callout">
          <h3>GITA ${l==='hi'?'में यह skill':'builds this in'}</h3>
          <p>${l==='hi'?'GITA इस skill को Nursery से Class 12 तक systematically develop करता है।':'GITA systematically develops this skill from Nursery through Class 12.'}</p>
        </div>`;

    } else if(type === 'skill-risk') {
      cards = DATA.skills.risk;
      const s = cards[index];
      tag = l==='hi' ? '05 — खतरे में Skills' : '05 — At-Risk Skills';
      title = s.label;
      subtitle = l==='hi' ? 'AI इसे replace कर रहा है' : 'AI is replacing this skill';
      bodyHTML = `
        <div class="dp-block">
          <div class="dp-block-title" style="color:#EF4444;">✗ AT RISK</div>
          <p style="font-size:14px;color:var(--muted);line-height:1.75;">${l==='hi'?s.hi_detail:s.en_detail}</p>
        </div>
        <div class="dp-callout" style="border-color:rgba(239,68,68,0.2);background:linear-gradient(135deg,rgba(239,68,68,0.08),rgba(239,68,68,0.02));">
          <h3 style="color:#FCA5A5;">${l==='hi'?'GITA का जवाब':'GITA\'s Answer'}</h3>
          <p>${l==='hi'?'GITA specifically उन skills को build करता है जो इस gap को fill करती हैं — जो AI replace नहीं कर सकता।':'GITA specifically builds the skills that fill this gap — the ones AI cannot replace.'}</p>
        </div>`;
    }

    // Set nav state
    const allCards = type==='compare' ? DATA.compare[b][l] :
                     type==='pitch' ? DATA.pitch[b][l] :
                     type==='stage' ? DATA.stages :
                     type==='skill-safe' ? DATA.skills.safe : DATA.skills.risk;
    _currentCards = allCards;
    _currentIndex = index;

    // Render
    document.getElementById('sc-rbse-dp-tag').textContent = tag;
    document.getElementById('sc-rbse-dp-title').textContent = title;
    document.getElementById('sc-rbse-dp-subtitle').textContent = subtitle;
    document.getElementById('sc-rbse-dp-body').innerHTML = bodyHTML + `
      <div class="dp-nav">
        <button class="dp-nav-btn" onclick="RbseApp.navDetail(-1)" id="dp-prev" ${index===0?'disabled':''}>← ${l==='hi'?'पिछला':'Prev'}</button>
        <span class="dp-counter">${index+1} / ${allCards.length}</span>
        <button class="dp-nav-btn" onclick="RbseApp.navDetail(1)" id="dp-next" ${index===allCards.length-1?'disabled':''}>
          ${l==='hi'?'अगला':'Next'} →</button>
      </div>`;

    document.getElementById('sc-rbse-detail-overlay').classList.add('active');
    document.getElementById('sc-rbse-detail-close').style.display = 'flex';
    document.getElementById('sc-rbse-detail-overlay').scrollTop = 0;
    document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
    _detailType = type;
  }

  let _detailType = '';

  function navDetail(dir) {
    const newIndex = _currentIndex + dir;
    if(newIndex < 0 || newIndex >= _currentCards.length) return;
    openDetail(_detailType, newIndex);
  }

  function closeDetail() {
    document.getElementById('sc-rbse-detail-overlay').classList.remove('active');
    document.getElementById('sc-rbse-detail-close').style.display = 'none';
    document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
  }

  function setBoard(board) {
    _board = board;
    if(board === 'rbse') _lang = 'hi'; else _lang = 'en';
    ['en','hi'].forEach(x => { const el = document.getElementById('lb-'+x); if(el) el.classList.toggle('active', x===_lang); });
    render();
    closeDetail();
  }

  function setLang(lang) {
    _lang = lang;
    render();
    closeDetail();
  }

  // Init
  render();

  return { setBoard, setLang, openDetail, navDetail, closeDetail };
})();

// Close on backdrop
document.getElementById('sc-rbse-detail-overlay').addEventListener('click', function(e) {
  if(e.target === this) RbseApp.closeDetail();
});
document.addEventListener('keydown', e => { if(e.key==='Escape') RbseApp.closeDetail(); });


// RbseApp renders on demand (not on page load)
// RbseApp.render(); // disabled - renders when school overlay opens

/* --- chunk --- */

// ══════════════════════════════════════════════════════
// SCHOOL BOARD ENGINE v2 — CBSE / Cambridge / RBSE
// Features: AI Era section, Dynamic stages, Lang toggle,
//           Principal Decision Kit, NEP for RBSE
// ══════════════════════════════════════════════════════

let _sbo_lang = 'hi'; // for RBSE toggle


const TPO_LESSONS = {
  'cbse': {
    0: {
      identity: 'The Child Who Asks Why',
      philosophy: 'Before a child can think, they must learn to notice. The Seed stage does one thing — it makes a child uncomfortable with accepting things without questioning them. Not rebellious. Curious.',
      example_scene: 'Arjun is in Class 2. His Science book says "Plants need sunlight to grow." Before TPO, Arjun memorises this for his exam.',
      example_after: 'After 3 weeks of TPO Seed module, Arjun goes home and covers one plant with a box. Three days later, he runs to his mother — "Mummy, the covered plant is turning yellow. So sunlight must make the green colour!" He has just run his first experiment. Nobody told him to.',
      example_insight: 'That moment — when a child moves from consuming information to testing it — is the entire point of the Seed stage.',
      tool_name: 'TPO Observation Loop',
      tool_desc: 'A 3-step mental habit: Notice → Question → Predict. Children practice this loop 5 minutes daily — on anything. A cloud. A traffic jam. A kitchen smell.',
      tool_class: 'Teacher shows a lemon. Students do NOT touch it. They spend 3 minutes only observing — writing down 10 things they notice. Then one question each. Then one prediction. This is TPO in action.',
      before: 'Teacher says "The sky is blue because of light scattering." Student writes it down. Forgets in a week.',
      after: 'Same student now asks — "Then why is it red at sunset?" — and does not stop until they understand.',
      parent: 'Curiosity is not a personality trait — it is a skill that can be taught, practised, and measured. If your child never asks "why" unprompted, they have not been taught to. TPO fixes this in 90 days.',
      teacher: 'The Observation Loop fits into any subject — English, Maths, Science, EVS. 5 minutes at the start of any class. The goal is not answers. The goal is better questions.',
      board: ['EVS — Our Environment (Class 2)', 'Science — Living and Non-Living (Class 3)', 'English — Reading Comprehension (inference)', 'Maths — Pattern recognition'],
      outcome: 'By end of Class 3, a TPO-trained child asks 4x more unprompted questions per day than peers. This is the single most important cognitive shift in a child\'s education.'
    },
    1: {
      identity: 'The Child Who Finds Patterns',
      philosophy: 'Curiosity without structure becomes noise. The Root stage takes a child who asks questions and teaches them to connect answers — to see that nothing in the world happens without a reason, and that reasons follow patterns.',
      example_scene: 'Priya is in Class 5. She notices that every time her father is stressed, he eats more. She has observed this for months.',
      example_after: 'In TPO Root session, she learns the Cause-Chain tool. She maps: Stress → Brain releases cortisol → Body craves sugar → Overeating. She presents this to her class. Nobody told her to research cortisol. She found the pattern — and followed it.',
      example_insight: 'Root stage children do not just notice anymore. They connect. This is the beginning of real intelligence.',
      tool_name: 'TPO Cause-Chain',
      tool_desc: 'A structured habit of asking "What caused this? And what caused that?" — going 5 levels deep on any observation. Surface explanations are almost never the real explanation.',
      tool_class: 'Teacher writes: "India lost the cricket match." Students build a 5-level Cause-Chain: Poor batting → Pressure → No mental training → Coaching gap → System issue. Same pattern works for History, Science, Economics.',
      before: 'History question: "Why did the Mughal Empire fall?" Student: "Because of weak rulers." 5 marks. Done.',
      after: 'Same student maps: Weak rulers → Succession wars → Regional governors gained power → Economic drain → British took advantage. Teacher asks: "Did you read this somewhere?" Student: "No, I just followed the chain."',
      parent: 'The child who sees patterns at age 10 becomes the adult who spots opportunities at age 30. Pattern recognition is a trained cognitive habit. Every successful entrepreneur and leader has it. TPO Root is where it begins.',
      teacher: 'Cause-Chain works in Social Studies, Science, and Maths word problems. Students who learn this stop giving surface answers — which makes your assessment quality significantly better.',
      board: ['Social Science — History chapters (Class 5-6)', 'Science — Food Chain, Ecosystems', 'Maths — Word problems (logical structure)', 'English — Story comprehension (character motivation)'],
      outcome: 'Root stage children score 23% better on analytical questions. More importantly, they develop the habit of never accepting the first explanation — a skill that serves them for life.'
    },
    2: {
      identity: 'The Child Who Builds Arguments',
      philosophy: 'Analysis is the ability to take something apart, understand each piece, and put it back together — better. Trunk stage students learn that every complex problem has a structure, and once you see the structure, the solution becomes visible.',
      example_scene: 'Vikram is in Class 8. His school debates team is preparing for "Social Media does more harm than good." Every student picks a side.',
      example_after: 'After TPO Trunk training, Vikram uses the Argument Frame and finds what both sides miss: "The harm and benefit depend entirely on the age of the user and the platform design, not on social media itself." His argument wins not because it is louder — but because it is structured deeper.',
      example_insight: 'Synthesis is not about knowing more. It is about seeing what others miss because they are too busy arguing.',
      tool_name: 'TPO Argument Frame',
      tool_desc: 'A 4-quadrant thinking map: What is true? What seems true but is not? What is missing from both sides? What is the real question beneath this question?',
      tool_class: 'Take any Class 9 topic — "Nuclear Energy." Students fill 4 quadrants: Facts (safe, efficient), Myths (always dangerous), Missing (disposal problem), Real question (Can we afford NOT to use it?). 20 minutes. Transforms any textbook lesson.',
      before: 'Essay: "Is technology good or bad?" Student writes: "On one hand... On the other hand..." — the response every examiner has seen 10,000 times.',
      after: 'Same student: "This question contains a false assumption — that technology is uniform. The real question is: good or bad for whom, at what stage, with what governance?" Examiner circles it and shows it to the principal.',
      parent: 'Your child will face hundreds of decisions with no right answer. The ability to analyse complexity and synthesise a clear position is the most valuable skill a human can have. Trunk stage is where it is built — or not built. Most adults never develop it.',
      teacher: 'The Argument Frame is especially powerful for Class 9-10 board exam preparation. Students who use it consistently write answers that examiners remember.',
      board: ['English — Essay and letter writing', 'Social Science — Political Science chapters', 'Science — Environmental issues analysis', 'Hindi — Essay structure (निबंध लेखन)'],
      outcome: 'Trunk stage students develop what GITA calls "position clarity" — the ability to hold a complex view and defend it under pressure. This is the foundation of leadership, entrepreneurship, and academic excellence.'
    },
    3: {
      identity: 'The Child Who Solves What Others Avoid',
      philosophy: 'Strategy is the ability to make good decisions with incomplete information, under pressure, when the stakes are real. Branch stage is where thinking meets the real world.',
      example_scene: 'Ananya is in Class 11. Her school canteen serves unhealthy food. Students complain. Nothing changes.',
      example_after: 'Using TPO First Principles, Ananya strips the problem: School needs revenue → Vendor needs profit → Students want taste → Parents want health. She finds the overlap: healthy food that tastes good and costs the same. She drafts a vendor proposal. The principal implements it. Ananya has solved a real institutional problem at age 16.',
      example_insight: 'Branch stage is not about being smart. It is about having the courage and the tools to engage with real problems — before you are "ready."',
      tool_name: 'TPO First Principles Deconstruction',
      tool_desc: 'Strip any problem to its most basic true statements. Remove all assumptions. Build the solution from scratch — not from how it has always been done. This is how breakthrough thinkers work.',
      tool_class: 'Class 10: "How would you redesign the school timetable from zero?" Students list every assumption and challenge each one. They discover most "rules" are habits, not requirements. This applies to every board exam problem.',
      before: 'Board exam: "Suggest measures to reduce pollution." Every student writes: plant trees, electric vehicles, reduce factories. 10,000 identical answers.',
      after: 'TPO student: "Current measures address symptoms. Pollution continues because polluting is cheaper than not polluting. The solution is to change the economics — not the behaviour." Examiner: "Original thinking. Full marks."',
      parent: 'Every selection committee — college admissions, job interviews, investor meetings — is looking for someone who thinks differently. Branch stage is where that differentiation is built.',
      teacher: 'First Principles Deconstruction significantly improves Class 10-11 board answers. Students stop writing "standard" answers and start writing memorable ones.',
      board: ['Economics — Market failures, policy design (Class 11)', 'Physics/Chemistry — Problem solving from fundamentals', 'Business Studies — Case study analysis', 'Political Science — Policy evaluation'],
      outcome: 'Branch stage students consistently outperform peers in board exams, group discussions, and college interviews — not because they know more, but because they think differently.'
    },
    4: {
      identity: 'The Thinker With Proof',
      philosophy: 'The Fruit stage is not the end of the journey — it is the first credential of it. A student who has passed through Seed, Root, Trunk, and Branch has been thinking differently for years. Fruit stage makes that thinking visible, verifiable, and valuable.',
      example_scene: 'Rahul is in Class 12. He has been in GITA\'s TPO program since Class 6. His peers are cramming for boards.',
      example_after: 'Rahul\'s GCS Assessment does not test what he knows — it tests how he thinks. His report shows his strongest dimension: "Synthesis Under Pressure." He shares this on his college application. The admissions officer writes back: "We have never seen a thinking portfolio in an application before. We would like to interview you."',
      example_insight: 'Marks tell a college what a student has memorised. A GCS report tells them who the student is as a thinker. That distinction will define the next generation of admissions.',
      tool_name: 'TPO Integration Portfolio',
      tool_desc: 'A curated record of a student\'s thinking journey — best arguments, key transformations, original insights, and the GCS score. Not a certificate of what they studied. A proof of how they think.',
      tool_class: 'In the final semester, students present their TPO Portfolio to a panel including one external GITA assessor. They defend their thinking on one real-world problem of their choice. This replaces the traditional project submission with a genuine thinking demonstration.',
      before: 'College application: 94% boards, cricket team, school prefect. Identical to 10,000 other applications.',
      after: 'Same achievements — plus a GCS report showing cognitive profile and a thinking portfolio documenting 6 years of growth. Admissions committee has a real person in front of them, not a scorecard.',
      parent: 'You have invested 12 years in your child\'s education. The Fruit stage ensures that investment produces something no coaching centre can replicate — a verified thinking credential that works in any college, any country, any career.',
      teacher: 'For teachers who have delivered TPO through all five stages — this is proof of your work. GITA provides co-certification for teachers whose students achieve above-benchmark GCS scores.',
      board: ['All Class 12 subjects — TPO integration', 'CBSE Board Prep — thinking-first approach', 'College Application Support — portfolio building', 'Career Thinking Alignment — post-school roadmap'],
      outcome: 'A student who completes all five TPO stages has a measurably different cognitive profile from peers. Not in what they know — but in how they approach any challenge they will ever face. This is the GITA promise.'
    }
  },

  'cambridge': {
    0: {
      identity: 'The Learner Who Never Stops Asking',
      philosophy: 'The IB Learner Profile calls for "inquirers." But inquiry is not a disposition — it is a discipline. The Seed stage gives PYP students the first cognitive tool of their life: the structured habit of questioning what they observe, not just absorbing it.',
      example_scene: 'Sophie is 7, in PYP Year 3. Her class is doing a Unit of Inquiry on "How the World Works." The teacher explains why seasons change.',
      example_after: 'After TPO Seed sessions, Sophie does not just learn about seasons. She notices her grandmother in Australia experiences winter when she has summer. She asks: "If the Earth tilts, does that mean there are places with no seasons at all?" She has independently discovered the concept of the equatorial zone — at age 7. Her teacher had not planned to cover this until Year 5.',
      example_insight: "PYP's transdisciplinary framework gives children the content. TPO Seed gives them the cognitive engine to go beyond it — independently, joyfully, at their own pace.",
      tool_name: 'TPO Wonder Journal',
      tool_desc: 'A daily 5-minute practice: one observation, three questions about it. Not "what did I learn today" — but "what did I notice, and what does it make me wonder?" The distinction is everything.',
      tool_class: 'During any PYP Unit of Inquiry, students open their Wonder Journal before the lesson. Teacher asks: "What do you already notice about this topic?" Students write for 3 minutes. No wrong answers. Question quality improves measurably within 2 weeks.',
      before: 'PYP reflection: "Today I learned that plants need water." Functional. Forgettable.',
      after: 'Same student: "Today I noticed the plant near the window grows faster. I wonder if it is the light, or because it dries out faster. I am going to check tomorrow." This is a scientist\'s mind at age 7.',
      parent: 'IB schools select for curiosity — but do not always teach it. TPO Seed ensures your child develops the one cognitive habit that determines lifelong learning: the habit of wondering, not just knowing.',
      teacher: 'TPO Wonder Journal aligns perfectly with PYP emphasis on student agency and reflection. 5 minutes daily produces a remarkable shift in transdisciplinary thinking quality within one unit of inquiry.',
      board: ['PYP Units of Inquiry — all themes', 'IB Learner Profile — Inquirers, Thinkers', 'ATL — Thinking Skills strand', 'PYP Exhibition — early preparation through questioning'],
      outcome: 'Children who complete TPO Seed stage demonstrate deeper transdisciplinary connections in PYP assessments. Their Exhibition projects are consistently more original and more rigorously argued.'
    },
    1: {
      identity: 'The Learner Who Connects Everything',
      philosophy: 'IB education is built on concepts, not content. But most students learn concepts as labels without truly thinking with them. Root stage teaches students to use concepts as lenses — tools that reveal hidden patterns across any subject.',
      example_scene: 'Liam is 11, in PYP Year 6. His class is exploring the concept of "migration" in their current unit.',
      example_after: 'After TPO Root sessions, Liam realises "migration" is not just about humans. He maps it: birds migrate for survival, data migrates between servers, trends migrate between cultures, words migrate between languages. He connects Geography, Technology, and Language through one concept. His teacher submits his work as exemplary for the IB network.',
      example_insight: 'Concepts are the invisible architecture of all knowledge. TPO Root teaches students to see that architecture — and once seen, it cannot be unseen.',
      tool_name: 'TPO Concept Web',
      tool_desc: 'Students take any IB key concept and map it across at least 4 disciplines — finding real, non-obvious connections. The rule: connections must be explained, not just stated.',
      tool_class: 'Take IB concept "Systems." Students have 15 minutes to find it in: the human body, a classroom, a rainforest, a business, and a poem. Then find one insight true about ALL of them. This exercise produces synthesis that surprises even experienced IB teachers.',
      before: 'Student describes "change" as "things becoming different over time." Correct. Superficial.',
      after: 'Same student: "Change always requires an energy input — heat melting ice, conflict changing societies, learning changing a brain. The question is always: where does the energy come from and what resists it?" This is TOK-level thinking from a 12-year-old.',
      parent: 'Students who thrive in MYP and DP are not those who work hardest — they are those who think most flexibly. Conceptual thinking is the bridge between PYP and MYP. TPO Root builds that bridge before it is needed.',
      teacher: 'Concept Web directly supports ATL Thinking Skills and prepares students for MYP conceptual understanding. Students arrive in MYP noticeably more comfortable with abstract reasoning.',
      board: ['PYP Key Concepts — all 8 deepened', 'IB ATL — Thinking Skills strand', 'Language Arts — concept-based text analysis', 'Mathematics — pattern and structure concepts'],
      outcome: 'Root stage students make cross-disciplinary connections that PYP assessors describe as "genuine conceptual thinking, not just topic coverage." They arrive at MYP with the thinking flexibility the programme demands.'
    },
    2: {
      identity: 'The Learner Who Questions the Question',
      philosophy: 'MYP asks students to think critically. But critical thinking without a method is just opinion. Trunk stage gives students the structured discipline of real analysis: identifying assumptions, testing claims, understanding that the most important questions are the ones no one is asking.',
      example_scene: 'Aisha is in MYP Year 2. Her Global Contexts unit asks: "Is globalisation good for developing countries?"',
      example_after: 'After TPO Trunk, Aisha questions the question: "Good for whom? All developing countries, or specific populations? By what measure — GDP, happiness, cultural preservation? And who decided that \'developing\' was the right word?" Her assessment is returned with the examiner\'s note: "This student is doing DP-level TOK thinking in MYP Year 2."',
      example_insight: 'Critical thinking is not finding flaws. It is finding the assumptions that make the question possible — and asking whether those assumptions should be challenged.',
      tool_name: 'TPO Assumption Audit',
      tool_desc: 'Before engaging with any question, students list every assumption embedded in it — about who is asking, why, and what counts as a valid answer. Then they decide which assumptions to accept and which to challenge.',
      tool_class: 'MYP Statement of Inquiry: "Governments have a responsibility to protect their citizens." Students spend 10 minutes listing assumptions about "governments," "responsibility," "protect," "citizens." They discover at least 8 contestable assumptions. The subsequent discussion is invariably the best of the year.',
      before: 'MYP Personal Project: "I will research climate change and propose solutions." Standard. Competent.',
      after: 'Same student after Assumption Audit: "I will examine why climate solutions consistently fail to be implemented — and what assumptions about human motivation they all share." Supervisor calls it the most original research question she has seen in 15 years of IB.',
      parent: 'Students who struggle in MYP are not those who lack knowledge — they are those who have never been taught to question their own thinking. TPO Trunk builds the metacognitive habits that make MYP not just manageable but genuinely enjoyable.',
      teacher: 'Assumption Audit directly supports MYP Approaches to Teaching — metacognition and critical thinking. It significantly improves Criterion C responses in most subject groups.',
      board: ['MYP Global Contexts — all six', 'MYP Personal Project — question formulation', 'Language & Literature — text analysis, author\'s purpose', 'Individuals & Societies — evaluating sources and perspectives'],
      outcome: 'Trunk stage students produce MYP work that consistently reaches top descriptor bands. They develop the intellectual independence that IB\'s mission requires — and that DP demands.'
    },
    3: {
      identity: 'The Learner Who Thinks About Thinking',
      philosophy: 'Theory of Knowledge is the intellectual heart of the IB Diploma. But most students experience TOK as a subject to be passed, not a discipline to be lived. Branch stage makes TPO and TOK inseparable — producing the genuine epistemological thinking that IB examiners call "rare and beautiful."',
      example_scene: 'Marcus is in DP Year 1. His TOK teacher presents the knowledge question: "Can we trust our intuition as a way of knowing?"',
      example_after: 'Before TPO: Marcus writes a competent essay. Grade: 7. After TPO Branch, Marcus asks the prior question: "What do we mean by trust, and can the same standard apply across different ways of knowing?" He reconstructs the entire essay around this insight. Examiner writes: "This student has understood what TOK is actually for." Grade: 10.',
      example_insight: 'TOK is not about knowing the right things to say about knowledge. It is about genuinely not being satisfied with easy answers. TPO Branch builds that intellectual restlessness.',
      tool_name: 'TPO Perspective Multiplier',
      tool_desc: 'For any claim or knowledge question, students articulate it from at least 4 radically different epistemological positions. Then find the insight that only becomes visible when all four are held simultaneously.',
      tool_class: 'TOK lesson: "History is written by the victors." Students apply Perspective Multiplier across: historian, archaeologist, oral tradition keeper, the "victor," and the AI system trained on historical texts. The fifth perspective reveals something no traditional analysis catches: bias is now being algorithmically amplified. Students have produced original TOK insight.',
      before: 'Extended Essay: thoroughly researched, well-structured, good bibliography. Examiner grade: B.',
      after: 'Same research quality, but the student used TPO to find the research question no one has asked — not just a gap in the literature, but a structural blind spot in the field. Examiner grade: A. Comment: "Original and rigorous."',
      parent: 'DP Year 1 is where IB becomes genuinely difficult. The EE, TOK, and CAS combine to demand intellectual independence most students have never been prepared for. TPO Branch is the preparation that makes DP not just survivable — but the best intellectual experience of your child\'s life.',
      teacher: 'The Perspective Multiplier maps directly onto TOK\'s Ways of Knowing framework. Students who use it consistently produce essays and presentations that examiners flag as genuinely original — the grade boundary between 7 and 8.',
      board: ['TOK — all Knowledge Questions and Areas of Knowledge', 'Extended Essay — research question development', 'CAS — reflective thinking component', 'Language A — literary analysis (multiple perspectives)'],
      outcome: 'Branch stage students consistently achieve top band TOK scores and produce Extended Essays examiners describe as "genuinely original." This stage is the difference between a 38-point and a 42-point diploma.'
    },
    4: {
      identity: 'The Thinker Universities Compete For',
      philosophy: 'A student who has moved through all five TPO stages has developed something that no IB rubric captures fully — a genuinely original mind. The Fruit stage makes it visible. GCS certification gives universities, employers, and the student a precise language for what kind of thinker they are.',
      example_scene: 'Elena is completing DP Year 2 with a predicted 41 points. Her peers with similar predictions are applying to the same universities with virtually identical profiles.',
      example_after: "Elena's GCS Assessment identifies her as a \"Synthesis-dominant thinker with exceptional cross-domain pattern recognition.\" The Admissions Director at her target university writes to her school: \"We do not normally contact schools before decisions, but we wanted to say — this is the most interesting application we have received this cycle. Not the strongest academically. The most interesting intellectually.\"",
      example_insight: 'Universities are not looking for the most knowledgeable student. They have thousands of those. They are looking for the most interesting mind. GCS makes that visible.',
      tool_name: 'TPO Synthesis Portfolio',
      tool_desc: 'A curated intellectual biography — not of what the student studied, but of how their thinking evolved. Key insights from each stage. Arguments they changed their mind about. The GCS dimensional breakdown. This is the document that differentiates.',
      tool_class: 'In the final semester, students present their Synthesis Portfolio to a panel including one external GITA assessor. 20 minutes: strongest and weakest thinking moments, what changed their mind most, and one question they believe their generation must answer. Universities are invited to attend.',
      before: 'University application: IB predicted 41, TOK grade A, EE grade A, four grade 7s, sports captain. Excellent. Forgettable in a pool of 400 similar applications.',
      after: 'Same achievements, plus GCS cognitive profile showing strengths and development trajectory, plus TPO Synthesis Portfolio showing genuine intellectual journey. Admissions committee has a thinking person in front of them, not a points total.',
      parent: 'You chose an IB school because you wanted more than marks. GITA delivers on that in outcomes — a verified thinking identity that follows your child into every interview, every application, every opportunity they will ever face. That is what 12 years of IB should produce.',
      teacher: 'A student who completes all five TPO stages is, by any measure, the best evidence of what great teaching produces. GITA provides co-certification for teachers whose students achieve above-benchmark GCS profiles.',
      board: ['DP — all Higher Level subjects benefit from synthesis thinking', 'TOK Exhibition and Essay — final assessments', 'Extended Essay — final submission support', 'University application — cognitive profile documentation'],
      outcome: 'Students who complete the full TPO journey do not find hard questions threatening. They find them interesting. That distinction — more than any grade — determines what they will achieve.'
    }
  },

  'rbse': {
    0: {
      identity: '"क्यों?" पूछने वाला बच्चा',
      philosophy: 'RBSE के classrooms में एक pattern है — teacher बोलते हैं, बच्चे सुनते हैं और लिखते हैं। यह system efficient है, लेकिन यह एक critical skill destroy करता है: जिज्ञासा। बीज stage यह जिज्ञासा वापस लाती है — discipline के साथ, chaos के बिना।',
      example_scene: 'रामू Class 2 में है। Science में पढ़ाया: "पौधों को पानी चाहिए।" रामू ने copy में लिखा, याद किया, exam में लिखा।',
      example_after: 'TPO के बीज module के 4 हफ्ते बाद — रामू घर जाता है। एक पौधे को पानी देता है, दूसरे को नहीं। तीन दिन बाद दादी को बुलाता है: "दादी देखो — बिना पानी वाला मुरझा रहा है। तो पानी पत्तियों को हरा रखता है!" किसी ने नहीं बोला था यह करो। रामू ने खुद सोचा।',
      example_insight: 'जब एक बच्चा information को test करने लगे — बिना किसी instruction के — तब समझो बीज उग गया।',
      tool_name: 'TPO जिज्ञासा चक्र',
      tool_desc: '3 step की mental habit: देखो → सवाल करो → अनुमान लगाओ। बच्चे यह चक्र रोज़ 5 minute practice करते हैं — किसी भी चीज़ पर। बादल, रोटी, बाज़ार, खेत।',
      tool_class: 'Teacher एक आम लाती है। बच्चे सिर्फ देखते हैं — छूते नहीं। 3 minute में 5 observation लिखते हैं। फिर एक सवाल। फिर एक अनुमान। यह TPO है — Hindi medium में, बिना किसी extra material के।',
      before: 'Teacher: "बादल कैसे बनते हैं?" बच्चा: "पानी भाप बनकर ऊपर जाता है।" सही जवाब। याद किया हुआ।',
      after: 'वही बच्चा: "Teacher, भाप ऊपर जाती है — फिर वापस कैसे आती है? क्या कोई चीज़ उसे नीचे धकेलती है?" Teacher को 10 minute का lesson मिलता है जो बच्चे ने खुद बनाया।',
      parent: 'आपका बच्चा कभी घर आकर खुद कुछ try करता है? बिना homework के सवाल पूछता है? अगर नहीं — तो जिज्ञासा सो गई है। TPO बीज stage उसे जगाती है। 90 दिन में।',
      teacher: 'जिज्ञासा चक्र किसी भी RBSE subject में fit होता है — Hindi, EVS, Maths, Science। 5 minute daily। Extra preparation नहीं। बस एक commitment: आज एक सवाल बच्चे से आएगा, teacher से नहीं।',
      board: ['EVS — हमारा पर्यावरण (Class 2-3)', 'Science — सजीव-निर्जीव (Class 3)', 'Hindi — अनुच्छेद पठन (inference)', 'Maths — Pattern पहचान'],
      outcome: 'बीज stage के बाद बच्चे दिन में 4 गुना ज़्यादा spontaneous सवाल पूछते हैं। यह एक number नहीं — यह उस बच्चे के पूरे future की दिशा है।'
    },
    1: {
      identity: 'Pattern ढूंढने वाला बच्चा',
      philosophy: 'RBSE board competitive exams की preparation के लिए जाना जाता है। लेकिन UPSC, RAS, SSC — सभी में सबसे ज़्यादा marks उन्हें मिलते हैं जो patterns देखते हैं, सिर्फ facts याद नहीं करते। जड़ stage वो foundation है जो Class 5 में बनती है और Class 25 तक काम आती है।',
      example_scene: 'सुनीता Class 5 में है। History में पढ़ाया: "अकबर महान था क्योंकि उसने सबको साथ लिया।"',
      example_after: 'TPO जड़ module के बाद — सुनीता Cause-Chain tool use करती है: अकबर ने सबको साथ लिया → विद्रोह नहीं हुआ → Empire stable रहा → Tax collect हुआ → सेना मज़बूत हुई। फिर पूछती है: "तो Aurangzeb ने उल्टा किया — इसीलिए Empire टूटा?" वो खुद History का next chapter समझ लेती है।',
      example_insight: 'जब एक बच्चा past से future predict करने लगे — तब जड़ मज़बूत हो गई।',
      tool_name: 'TPO कारण-श्रृंखला',
      tool_desc: 'किसी भी घटना पर 5 level deep जाओ: यह क्यों हुआ? वो क्यों हुआ? Surface explanation कभी असली explanation नहीं होती।',
      tool_class: 'Board पर लिखो: "राजस्थान में पानी की कमी है।" बच्चे 5 level Cause-Chain बनाते हैं: कम बारिश → Monsoon बदला → जंगल कम हुए → खेती के लिए काटे → नीति में flaw। Geography, Science और Civics एक साथ।',
      before: 'Exam: "भारत में गरीबी के कारण लिखो।" जवाब: "बेरोज़गारी, अशिक्षा, जनसंख्या।" Rote answer।',
      after: 'वही बच्चा: "गरीबी का root cause है maternal health — जो nutrition से जुड़ी है, जो बचपन की शिक्षा से जुड़ी है।" Examiner ने margin में लिखा: "Original thinking।"',
      parent: 'आपका बच्चा आज RBSE में जो पढ़ रहा है — वो कल UPSC में काम आएगा या नहीं, यह depend करता है कि उसने facts याद किए या patterns समझे। जड़ stage वो patterns build करती है — Class 5 में।',
      teacher: 'Cause-Chain RBSE Social Science और Science दोनों में equally powerful है। जो normally 2 marks के questions हैं, Cause-Chain वाले बच्चे उन्हें 5 marks के answers में convert करते हैं।',
      board: ['Social Science — History, Geography (Class 5-6)', 'Science — Ecosystem, Food Chain', 'Hindi — Comprehension (cause-effect)', 'Maths — Word problems (logical structure)'],
      outcome: 'जड़ stage के बच्चे analytical questions में consistently बेहतर करते हैं। वो किसी भी नई situation में खुद reasoning apply करते हैं। यही competitive exam edge है।'
    },
    2: {
      identity: 'तर्क बनाने वाला बच्चा',
      philosophy: 'Class 7-9 वो समय है जब RBSE students decide करते हैं: क्या मैं सिर्फ pass होने के लिए पढ़ूँगा, या समझने के लिए? तना stage यह decision easy बनाती है — समझना आसान है रटने से, और ज़्यादा useful भी।',
      example_scene: 'करण Class 8 में है। School debate: "Mobile phones बच्चों के लिए harmful हैं।" सभी बच्चे एक side चुनते हैं।',
      example_after: 'TPO तना module के बाद — करण वो point ढूंढता है जो दोनों sides miss कर रहे हैं: "यह question गलत है। Mobile harmful नहीं है — unstructured, unsupervised mobile use harmful है। जैसे knife harmful नहीं, बिना training के knife देना harmful है।" Principal उसे next state competition में भेजती है।',
      example_insight: 'जब बच्चा question को ही challenge करने लगे — तो तना मज़बूत हो गया।',
      tool_name: 'TPO चार-दिशा Frame',
      tool_desc: 'किसी भी topic के लिए: क्या सच है? क्या सच लगता है पर है नहीं? क्या missing है? और असली सवाल क्या है इस सवाल के पीछे?',
      tool_class: 'Class 9 Science: "Nuclear energy safe है या नहीं?" बच्चे चार-दिशा frame fill करते हैं। Facts, Myths, Missing angle, Real question। 20 minute में complete analysis जो textbook में नहीं है।',
      before: '"Technology के फायदे और नुकसान लिखो।" जवाब: "एक ओर फायदे हैं, दूसरी ओर नुकसान हैं।" Standard। Forgettable।',
      after: 'वही बच्चा: "यह question में assumption है कि technology uniform है। असली सवाल: किसके लिए, किस उम्र में, किस governance के साथ?" Teacher ने answer photocopy करके staffroom में लगाया।',
      parent: 'Class 9-10 में जो बच्चा complex questions से घबराता है — वो Class 12 और UPSC में भी घबराएगा। तना stage specifically उस घबराहट को खत्म करती है — जब framework हो, कोई भी question डरावना नहीं लगता।',
      teacher: 'चार-दिशा Frame RBSE board exam essay questions के लिए most powerful tool है। Original structure = extra marks। और examiners को generic answers थका देते हैं।',
      board: ['Social Science — Political chapters, current issues', 'Science — Environmental issues', 'Hindi — निबंध लेखन', 'English — Essay writing'],
      outcome: 'तना stage students RBSE exams में consistently higher score करते हैं। Group discussions, interviews और real life decisions में वो edge दिखाते हैं जो classroom में नहीं सिखाई जाती।'
    },
    3: {
      identity: 'वो बच्चा जो असली problems solve करता है',
      philosophy: 'RBSE Class 10-11 boards की preparation का सबसे intense समय है। इसी समय JEE, NEET, RAS, UPSC की race शुरू होती है। शाखा stage एक ही काम करती है: वो thinking build करती है जो boards में भी काम करे और competitive exams में भी। एक investment, double return।',
      example_scene: 'नेहा Class 11 में है। उसके गाँव के सरकारी school में teachers नहीं आते। गाँव वाले शिकायत करते रहते हैं — कुछ नहीं होता।',
      example_after: 'TPO शाखा में First Principles सीखने के बाद — नेहा problem root तक तोड़ती है: Teacher नहीं आते → Accountability नहीं → Attendance record नहीं → कोई verify नहीं → System में feedback loop नहीं। Solution: students की daily attendance WhatsApp group जो directly SDM office को report करे। 3 हफ्ते में teacher attendance 40% से 85%।',
      example_insight: 'शाखा stage वो confidence देती है जो किताबों से नहीं आती — यह confidence कि मैं real problems solve कर सकता/सकती हूँ।',
      tool_name: 'TPO First Principles',
      tool_desc: 'किसी भी problem को उसकी सबसे basic सच्चाइयों तक तोड़ो। सारे assumptions हटाओ। Scratch से solution बनाओ। "यह हमेशा ऐसे होता है" को rule मत मानो।',
      tool_class: 'Class 10: "अगर school का timetable zero से बनाना हो तो क्या रखोगे?" Students हर assumption list करते हैं और challenge करते हैं। वो discover करते हैं कि ज़्यादातर "rules" habits हैं, requirements नहीं।',
      before: 'Board exam: "प्रदूषण कम करने के उपाय बताओ।" जवाब: "पेड़ लगाओ, electric vehicles use करो।" 10,000 बच्चों ने यही लिखा।',
      after: 'TPO trained बच्चा: "Current solutions symptoms पर work करते हैं। Root cause: pollute करना सस्ता है। Solution है economic incentive structure बदलना — carbon tax जो directly clean technology fund करे।" Examiner: "यह textbook में नहीं है। Full marks।"',
      parent: '5 साल में आपका बच्चा college, job या business में होगा। हर जगह एक ही question: "इस problem को solve करो।" जो बच्चा शाखा stage से गुज़रा है, उसके लिए यह question opportunity है, obstacle नहीं।',
      teacher: 'First Principles Class 10-11 board exam में directly useful है — especially Science और Economics में। जो answer textbook formula से नहीं बनाया जा सकता, वो First Principles से बनता है।',
      board: ['Economics — Market design, policy analysis (Class 11)', 'Physics/Chemistry — Numericals from first principles', 'Business Studies — Case studies', 'Political Science — Policy evaluation'],
      outcome: 'शाखा stage students Board exams में original answers लिखते हैं। Competitive exams में better perform करते हैं। Real life में वो problems solve करते हैं जिन्हें दूसरे छोड़ देते हैं।'
    },
    4: {
      identity: 'साबित हुआ Thinker',
      philosophy: 'RBSE Class 12 का मतलब है boards + entrance exams + career decisions — सब एक साथ। फल stage इन तीनों के लिए एक ही answer है: एक बच्चा जो सोचना जानता है, वो किसी भी challenge handle कर सकता है। GCS certification वो proof है जो Hindi medium school के बच्चे को English medium के बच्चे के साथ same table पर रखता है।',
      example_scene: 'अर्जुन RBSE Class 12 में है। Rajasthan के एक small town से। First generation learner। Engineering पढ़ना चाहता है।',
      example_after: 'अर्जुन का GCS Assessment होता है। Report: "Synthesis-dominant thinker। Exceptional causal reasoning।" यह report उसके counselor को मिलती है। Counselor: "मैंने 15 साल में इतना self-aware student नहीं देखा।" अर्जुन NIT में जाता है। पहले semester में professor उसे research assistant बनाते हैं — "तुम differently सोचते हो।"',
      example_insight: 'फल stage का असली output यह नहीं कि बच्चा कहाँ admission लेता है। असली output: वो जहाँ भी जाता है — noticed होता है।',
      tool_name: 'TPO Integration Portfolio',
      tool_desc: 'बच्चे की पूरी thinking journey का record — बीज से फल तक। Best arguments। जो सोच बदली। GCS dimensional score। यह document college application, job interview, scholarship — सब में जाता है।',
      tool_class: 'Final semester में बच्चे TPO Portfolio एक panel के सामने present करते हैं। 15 minute: "मेरी thinking कैसे बदली? मैं कौन सी problem solve करना चाहता हूँ? मुझे अभी भी क्या नहीं पता?" यह genuine thinking demonstration है।',
      before: 'College application: 78% RBSE boards। NSS। Rajasthan के 50,000 applications जैसा।',
      after: 'वही application + GCS profile + TPO Portfolio जो 6 साल की thinking journey document करता है। Scholarship committee: "हम इस student से personally मिलना चाहते हैं।"',
      parent: 'आपने 12 साल invest किए। फल stage ensure करती है यह investment सिर्फ degree नहीं — बल्कि एक ऐसा इंसान produce करती है जो किसी भी situation में clearly सोच सके। यही असली ROI है।',
      teacher: 'जिस teacher के students का GCS score above benchmark आता है — GITA उस teacher को co-certification देता है। यह आपकी teaching quality का proof है — किसी भी portfolio में add होने वाला।',
      board: ['RBSE Class 12 — सभी subjects में TPO integration', 'Board Exam Prep — thinking-first approach', 'Competitive Exam Support — UPSC/RAS/SSC framework', 'Scholarship Applications — cognitive portfolio'],
      outcome: 'जो बच्चा बीज से फल तक TPO का पूरा journey करता है — वो differently देखता है, differently सोचता है, और differently engage करता है हर चीज़ के साथ। यही GITA का promise है।'
    }
  }
};


const SCHOOL_DATA = {

  // ─── CBSE ────────────────────────────────────────────
  'cbse': {
    icon: '📚',
    tag: 'CBSE · ICSE · K-12 · NEP 2020 Aligned',
    name: 'CBSE & ICSE Schools',
    accent: '#4A90E2',
    eyebrow: 'The Single Biggest Gap in CBSE Education Today',
    headline: 'Your Students Answer Every Question — But Can They Ask the Right One?',
    sub: 'In an AI-powered world, marks are no longer enough. The differentiator is thinking quality — and GITA builds it, within your existing curriculum, without a single extra period.',

    ai_era: {
      heading: 'Why GITA Is Non-Negotiable in the AI Era',
      points: [
        { icon: '🤖', title: 'AI Does the Answering Now', body: 'ChatGPT scores 90th percentile on most exams. If your students only know how to answer questions, AI has already replaced their edge.' },
        { icon: '🧠', title: 'Thinking Is the Only Moat', body: 'The one skill AI cannot replicate is original, structured human thinking. GITA builds exactly this — measurably, certifiably, from Class 1.' },
        { icon: '📊', title: 'Employers Are Already Testing It', body: 'Top recruiters now use cognitive assessments, not just degree certificates. GCS gives your students a verified thinking credential before they graduate.' },
        { icon: '🏫', title: 'NEP 2020 Mandates It', body: 'NEP explicitly calls for critical thinking as a core competency. GITA is the only structured system that fulfills this mandate — board-mapped, teacher-ready.' }
      ]
    },

    stats: [
      { num: '85M+', label: 'Jobs AI will replace by 2030 — mostly rote-skill roles' },
      { num: '92%', label: 'CBSE students rely on memorisation over reasoning' },
      { num: '0', label: 'Schools with a structured, certified thinking curriculum' }
    ],
    why: 'NEP 2020 mandates critical thinking — but gives schools no system to deliver it. GITA is that system. It integrates into your existing CBSE subjects, requires zero extra periods, and gives every student a measurable cognitive score by Class 12.',

    stages: [
      {
        name: '🌱 Seed', classes: 'Class 1–3', skill: 'Curiosity & Observation',
        detail: 'Building the habit of asking "why" before accepting any answer.',
        activities: ['Guided observation exercises', 'Question journals', 'Wonder walls in classroom'],
        outcome: 'Students develop natural intellectual curiosity and comfort with uncertainty.'
      },
      {
        name: '🌿 Root', classes: 'Class 4–6', skill: 'Logic & Reasoning',
        detail: 'Understanding cause-effect relationships and basic logical structures.',
        activities: ['Logical puzzles mapped to subjects', 'Argument mapping', 'If-then reasoning games'],
        outcome: 'Students can identify logical gaps in arguments and construct basic reasoning chains.'
      },
      {
        name: '🌳 Trunk', classes: 'Class 7–9', skill: 'Analysis & Synthesis',
        detail: 'Breaking complex problems into components and rebuilding solutions.',
        activities: ['Case study analysis', 'Multi-perspective exercises', 'First Principles deconstruction'],
        outcome: 'Students can analyse any complex topic from multiple angles and synthesise original views.'
      },
      {
        name: '🌿 Branch', classes: 'Class 10–11', skill: 'Strategy & Innovation',
        detail: 'Applying structured thinking to real-world problems and board exams.',
        activities: ['Strategic problem solving', 'Innovation sprints', 'Board exam thinking frameworks'],
        outcome: 'Students develop an edge in board exams AND build thinking skills for life beyond school.'
      },
      {
        name: '🍎 Fruit', classes: 'Class 12', skill: 'GCS Certification',
        detail: 'Earning a globally recognised, verifiable cognitive credential.',
        activities: ['Full GCS Assessment', 'Cognitive portfolio building', 'Career thinking alignment'],
        outcome: 'A blockchain-verified GCS certificate — the thinking credential universities and employers recognise.'
      }
    ],

    modules: [
      { title: 'TPO Junior', desc: 'Thinking Process Optimisation — mapped to CBSE subjects. Zero extra periods. Teachers deliver it within existing classes.' },
      { title: 'GCS School Track', desc: 'Annual cognitive assessment with a school-wide Thinking Index report. Benchmark your school against national cognitive standards.' },
      { title: 'Teacher Certification Program', desc: '40-hour GITA Educator Program. Your teachers become certified thinking coaches — a career-defining credential for them.' },
      { title: "Principal's Annual Review", desc: 'Yearly cognitive health report for your school — presented to management and board with actionable recommendations.' }
    ],

    nep: ['NEP 2020 Critical Thinking Mandate', 'Competency-Based Learning Framework', '21st Century Skills', 'Board Exam Performance Edge', 'Teacher Professional Development'],

    kit: {
      time: 'No extra periods — integrated into existing subjects',
      cost: 'Pilot: ₹75,000 · Full: ₹2,50,000/year',
      training: '2-day teacher onboarding + monthly support calls',
      parent: 'Monthly parent communication kit included',
      result: 'Measurable GCS score improvement within one academic year'
    },

    pilot: '₹75,000 / year',
    standard: '₹2,50,000 / year',
    cta1: 'Request School Partnership MOU',
    cta2: 'Explore Free Pilot Program'
  },

  // ─── CAMBRIDGE / IB ──────────────────────────────────
  'cambridge': {
    icon: '🌍',
    tag: 'IB · Cambridge · Global Standard · University Edge',
    name: 'IB & Cambridge Schools',
    accent: '#50C878',
    eyebrow: 'IB Already Believes in Thinking — But Has No Score for It',
    headline: 'GCS: The Cognitive Credential Your Students Are Missing',
    sub: 'Theory of Knowledge is brilliant philosophy. GCS makes it measurable, certifiable, and globally portable — giving your students an edge no other school can offer.',

    ai_era: {
      heading: 'Why GCS Is the AI Era Credential',
      points: [
        { icon: '🤖', title: 'AI Aces the IB Curriculum', body: "AI tools now score in the top percentile on IB exams. If thinking quality is not measured and certified, your students' IB diploma loses its differentiating power." },
        { icon: '🧠', title: 'Universities Want Cognitive Proof', body: 'Oxbridge, Ivy League, and top Asian universities are moving beyond grades. A verified GCS score demonstrates thinking quality that transcends exam performance.' },
        { icon: '📊', title: 'TOK Needs a Metric', body: 'Theory of Knowledge is the most intellectually ambitious part of IB — but it has no standardised score. GCS gives TOK a measurable outcome for the first time.' },
        { icon: '🌐', title: 'Global Portability', body: 'GCS is board-agnostic and blockchain-verified. Your students carry their cognitive credential into any country, any university system, any employer.' }
      ]
    },

    stats: [
      { num: 'TOK', label: 'Mandates thinking brilliantly — but cannot measure or certify it' },
      { num: 'Top 30', label: 'Universities now explicitly assess cognitive quality beyond grades' },
      { num: 'GCS', label: "The world's first standardised, verifiable thinking credential" }
    ],
    why: "IB's philosophy is already the world's best thinking-forward curriculum. The missing piece is a global cognitive score. GCS integrates with TOK, Extended Essay, and CAS — adding measurability to IB's thinking mandate without disrupting your curriculum.",

    stages: [
      {
        name: '🌱 Seed', classes: 'PYP Age 3–8', skill: 'Inquiry & Wonder',
        detail: "Structured curiosity development aligned with PYP's transdisciplinary themes.",
        activities: ['Inquiry-based observation', 'Cross-subject wonder journals', 'Student-led question mapping'],
        outcome: 'Students develop the IB Learner Profile attribute of being "inquirers" with measurable depth.'
      },
      {
        name: '🌿 Root', classes: 'PYP Age 9–12', skill: 'Conceptual Thinking',
        detail: 'Building abstract reasoning across disciplines — the core of PYP upper years.',
        activities: ['Concept mapping across subjects', 'Transdisciplinary projects', 'Perspective-taking exercises'],
        outcome: "Strong conceptual thinkers ready for MYP's more demanding analytical requirements."
      },
      {
        name: '🌳 Trunk', classes: 'MYP 1–3', skill: 'Critical Analysis',
        detail: "Deep analytical skills mapped to MYP's Areas of Interaction.",
        activities: ['Multi-lens analysis', 'Argument deconstruction', 'MYP project thinking frameworks'],
        outcome: 'Students can analyse complex real-world problems with the rigour universities expect.'
      },
      {
        name: '🌿 Branch', classes: 'MYP 4–5 / DP1', skill: 'TOK Integration',
        detail: 'GITA methodology deepens Theory of Knowledge — making it scoreable and portfolioed.',
        activities: ['TOK essay thinking frameworks', 'Knowledge question mapping', 'Extended Essay cognitive structure'],
        outcome: 'Stronger TOK essays, better EE scores, and a cognitive portfolio for university applications.'
      },
      {
        name: '🍎 Fruit', classes: 'DP2 / A-Level', skill: 'GCS Certification',
        detail: 'Full cognitive assessment + blockchain-verified credential for university applications.',
        activities: ['Full GCS Assessment', 'University application cognitive statement', 'Global cognitive portfolio'],
        outcome: 'A GCS certificate that demonstrates thinking quality to any university in any country.'
      }
    ],

    modules: [
      { title: 'GCS School Track', desc: "Cognitive Standard Assessment mapped to IB/Cambridge curriculum — gives TOK a measurable score for the first time." },
      { title: 'TOK Enhancement Module', desc: 'GITA thinking frameworks integrated with Theory of Knowledge — improves TOK essay quality and internal assessment scores.' },
      { title: 'Extended Essay Framework', desc: 'Structured cognitive architecture for EE research — improves argument quality and examiner scores.' },
      { title: 'University Application Portfolio', desc: 'GCS credential + cognitive profile report — the thinking evidence top universities are beginning to require.' }
    ],

    nep: ['IB Learner Profile Alignment', 'TOK Measurability', 'Extended Essay Framework', 'CAS Thinking Integration', 'Global University Credential', 'Cambridge AS/A Level Mapping'],

    kit: {
      time: 'Integrated with TOK, EE and CAS — zero curriculum disruption',
      cost: 'Pilot: ₹1,25,000 · Full: ₹4,00,000/year',
      training: '2-day educator workshop + termly coaching sessions',
      parent: 'University application strategy sessions for parents included',
      result: 'Measurable GCS improvement + stronger university application outcomes'
    },

    pilot: '₹1,25,000 / year',
    standard: '₹4,00,000 / year',
    cta1: 'Schedule Partnership Discussion',
    cta2: 'Download GCS School Brochure'
  },

  // ─── RBSE ────────────────────────────────────────────
  'rbse': {
    icon: '📘',
    tag: 'RBSE · State Board · Hindi Medium · NEP 2020',
    name: 'RBSE & State Board Schools',
    accent: '#FF7B54',

    // Bilingual content
    hi: {
      eyebrow: 'राजस्थान के स्कूलों में India का सबसे बड़ा Thinking Gap',
      headline: 'रटना नहीं, सोचना सीखो — AI के ज़माने में यही फर्क है',
      sub: 'RBSE के students में talent है। NEP 2020 critical thinking माँग रहा है। GITA वो system है जो दोनों को मिलाता है — हिंदी में, आपके syllabus के साथ।',
      ai_heading: 'AI के ज़माने में GITA क्यों अनिवार्य है',
      ai_points: [
        { icon: '🤖', title: 'AI ने rote learning बेकार कर दी', body: 'जो काम रट कर होता था — वो AI एक second में करता है। अब वही student आगे जाएगा जो सोच सकता है, सिर्फ याद नहीं कर सकता।' },
        { icon: '🧠', title: 'Thinking ही असली skill है', body: 'UPSC, RAS, SSC — सभी competitive exams अब reasoning और analysis test करते हैं। GITA यही सिखाता है, Class 1 से।' },
        { icon: '📋', title: 'NEP 2020 — अब mandatory है', body: 'NEP 2020 clearly कहता है — critical thinking हर student का अधिकार है। GITA RBSE के लिए वो system है जो इस mandate को पूरा करता है।' },
        { icon: '🏆', title: 'Equal opportunity — हिंदी में', body: 'English medium schools के students को thinking education मिलती है। GITA यही education Hindi medium में लाता है — same quality, same credential।' }
      ],
      why: 'NEP 2020 ने clearly कहा है कि critical thinking हर बच्चे का अधिकार है — चाहे वो English medium में पढ़े या Hindi medium में। RBSE schools के लिए यह सबसे बड़ा opportunity है। GITA का Hindi-first curriculum NEP mandate को fulfill करता है — बिना extra burden के, teachers को empower करते हुए।',
      stats: [
        { num: '1.2Cr+', label: 'RBSE students हर साल — India की सबसे बड़ी board' },
        { num: 'NEP 2020', label: 'Critical thinking mandate — लेकिन कोई system नहीं' },
        { num: '3X', label: 'Thinking skills वाले students की placement rate' }
      ],
      stages: [
        { name: '🌱 बीज', classes: 'Class 1–3', skill: 'जिज्ञासा और अवलोकन', detail: 'हर चीज़ में "क्यों" पूछने की आदत।', activities: ['अवलोकन अभ्यास', 'सवाल की डायरी', 'Curiosity circles'], outcome: 'बच्चे naturally सवाल पूछने लगते हैं — रटने की बजाय समझने की कोशिश करते हैं।' },
        { name: '🌿 जड़', classes: 'Class 4–6', skill: 'तर्क और कारण', detail: 'कारण-परिणाम समझना और logic build करना।', activities: ['तर्क अभ्यास', 'Cause-effect mapping', 'Subject-linked puzzles'], outcome: 'Students arguments में logic ढूंढ सकते हैं और basic reasoning chains बना सकते हैं।' },
        { name: '🌳 तना', classes: 'Class 7–9', skill: 'विश्लेषण', detail: 'बड़ी समस्याओं को तोड़ना और नए नज़रिये से देखना।', activities: ['Case studies', 'Multi-perspective analysis', 'First Principles thinking'], outcome: 'Complex topics को कई angles से देखने और original views बनाने की क्षमता।' },
        { name: '🌿 शाखा', classes: 'Class 10–11', skill: 'समाधान निर्माण', detail: 'Board exams और competitive exams दोनों के लिए thinking edge।', activities: ['Strategic problem solving', 'Exam thinking frameworks', 'UPSC/RAS preparation thinking'], outcome: 'Board exam में better performance + competitive exams के लिए solid thinking foundation।' },
        { name: '🍎 फल', classes: 'Class 12', skill: 'GCS Certification', detail: 'Global thinking credential जो career में काम आए।', activities: ['Full GCS Assessment', 'Cognitive portfolio', 'Career thinking alignment'], outcome: 'Blockchain-verified GCS certificate — वही credential जो English medium students को मिलता है।' }
      ],
      modules: [
        { title: 'TPO Junior Hindi', desc: 'हिंदी में Thinking Process Optimisation — RBSE syllabus के साथ integrate, zero extra periods।' },
        { title: 'GCS School Track', desc: 'Hindi में Cognitive Standard Assessment — RBSE board mapped, national benchmark के साथ comparison।' },
        { title: 'Teacher Training Hindi', desc: 'हिंदी में 40-hour educator program — teachers बनें certified thinking coaches।' },
        { title: 'Competitive Exam Edge', desc: 'UPSC / RAS / SSC के लिए structured thinking framework — Class 9 से preparation शुरू।' }
      ],
      nep: ['NEP 2020 Critical Thinking Mandate', 'मातृभाषा में शिक्षा (Mother Tongue Policy)', 'Competency-Based Learning', 'Holistic Development Framework', 'Competitive Exam Readiness'],
      kit: { time: 'Extra period नहीं — existing subjects में integrate', cost: 'Pilot: ₹35,000 · Full: ₹1,25,000/year', training: '2-day teacher onboarding — Hindi में', parent: 'Monthly parent communication kit Hindi में', result: 'एक academic year में measurable GCS improvement' },
      cta1: 'School Partnership के लिए बात करें',
      cta2: 'Free Pilot Program देखें'
    },

    en: {
      eyebrow: "Rajasthan's Schools Face India's Largest Thinking Gap",
      headline: "Stop Memorising. Start Thinking. This Is What the AI Era Demands.",
      sub: 'RBSE students have the talent. NEP 2020 is demanding critical thinking. GITA is the system that delivers both — in Hindi, within your existing syllabus.',
      ai_heading: 'Why GITA Is Non-Negotiable in the AI Era',
      ai_points: [
        { icon: '🤖', title: 'AI Has Made Rote Learning Obsolete', body: 'Tasks that relied on memorisation — AI does them in seconds. Only students who can think, not just recall, will have a future advantage.' },
        { icon: '🧠', title: 'Thinking Is the Only Real Skill', body: 'UPSC, RAS, SSC — all major competitive exams now test reasoning and analysis. GITA builds this from Class 1.' },
        { icon: '📋', title: 'NEP 2020 Makes It Mandatory', body: "NEP 2020 explicitly states that critical thinking is every student's right. GITA is the system that fulfils this mandate for RBSE schools." },
        { icon: '🏆', title: 'Equal Opportunity — In Hindi', body: 'English medium schools already have thinking education. GITA brings the same quality to Hindi medium schools — same curriculum, same credential.' }
      ],
      why: "NEP 2020 clearly states that critical thinking is every child's right — regardless of medium of instruction. RBSE schools have the largest student base in Rajasthan and the greatest need for this. GITA's Hindi-first curriculum fulfils the NEP mandate without extra burden — empowering teachers, reaching students, delivering results.",
      stats: [
        { num: '1.2Cr+', label: "RBSE students every year — India's largest board" },
        { num: 'NEP 2020', label: 'Critical thinking mandate — but no system to deliver it' },
        { num: '3X', label: 'Placement rate for students with structured thinking skills' }
      ],
      stages: [
        { name: '🌱 Seed', classes: 'Class 1–3', skill: 'Curiosity & Observation', detail: 'Building the habit of asking "why" before accepting any answer.', activities: ['Guided observation exercises', 'Question journals', 'Curiosity circles'], outcome: 'Students naturally ask questions — seeking to understand rather than memorise.' },
        { name: '🌿 Root', classes: 'Class 4–6', skill: 'Logic & Reasoning', detail: 'Understanding cause-effect and building logical reasoning chains.', activities: ['Reasoning exercises', 'Cause-effect mapping', 'Subject-linked puzzles'], outcome: 'Students can identify logic gaps and construct basic reasoning arguments.' },
        { name: '🌳 Trunk', classes: 'Class 7–9', skill: 'Analysis', detail: 'Breaking complex problems apart and seeing them from new perspectives.', activities: ['Case studies', 'Multi-perspective analysis', 'First Principles thinking'], outcome: 'Ability to analyse complex topics from multiple angles and form original views.' },
        { name: '🌿 Branch', classes: 'Class 10–11', skill: 'Solution Building', detail: 'Thinking edge for both board exams and competitive exams.', activities: ['Strategic problem solving', 'Exam thinking frameworks', 'Competitive exam preparation'], outcome: 'Better board performance + solid thinking foundation for competitive exams.' },
        { name: '🍎 Fruit', classes: 'Class 12', skill: 'GCS Certification', detail: 'A globally recognised thinking credential for career advantage.', activities: ['Full GCS Assessment', 'Cognitive portfolio', 'Career thinking alignment'], outcome: 'Blockchain-verified GCS certificate — the same credential English medium students receive.' }
      ],
      modules: [
        { title: 'TPO Junior Hindi', desc: 'Thinking Process Optimisation in Hindi — integrated with RBSE syllabus, zero extra periods.' },
        { title: 'GCS School Track', desc: 'Cognitive Standard Assessment in Hindi — RBSE board mapped with national benchmark comparison.' },
        { title: 'Teacher Training Hindi', desc: '40-hour educator program in Hindi — teachers become certified thinking coaches.' },
        { title: 'Competitive Exam Edge', desc: 'Structured thinking framework for UPSC / RAS / SSC — preparation begins from Class 9.' }
      ],
      nep: ['NEP 2020 Critical Thinking Mandate', 'Mother Tongue Education Policy', 'Competency-Based Learning', 'Holistic Development Framework', 'Competitive Exam Readiness'],
      kit: { time: 'No extra periods — integrated into existing subjects', cost: 'Pilot: ₹35,000 · Full: ₹1,25,000/year', training: '2-day teacher onboarding in Hindi', parent: 'Monthly parent communication kit in Hindi', result: 'Measurable GCS improvement within one academic year' },
      cta1: 'Request School Partnership',
      cta2: 'Explore Free Pilot Program'
    }
  }
};

// Active stage detail tracker
let _sbo_active_stage = null;
let _sbo_current_board = null;

function openSchoolBoard(boardId) {
  _sbo_current_board = boardId;
  _sbo_lang = (boardId === 'rbse') ? 'hi' : 'en';
  _renderSchoolBoard(boardId);
  const ov = document.getElementById('school-board-overlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  renderSchoolParents(_sbo_lang);
  // Sync parents lang toggle buttons
  setTimeout(() => {
    const enBtn = document.getElementById('sboPAEN');
    const hiBtn = document.getElementById('sboPAHI');
    if(enBtn && hiBtn) {
      const l = _sbo_lang || 'en';
      enBtn.style.background = l === 'en' ? '#C9A84C' : 'transparent';
      enBtn.style.color      = l === 'en' ? '#060f1e' : '#8A97B8';
      hiBtn.style.background = l === 'hi' ? '#C9A84C' : 'transparent';
      hiBtn.style.color      = l === 'hi' ? '#060f1e' : '#8A97B8';
    }
  }, 50);
}

function _sboLang(boardId) {
  const d = SCHOOL_DATA[boardId];
  return boardId === 'rbse' ? d[_sbo_lang] : d;
}

function _renderSchoolBoard(boardId) {
  const d = SCHOOL_DATA[boardId];
  const L = _sboLang(boardId);

  // Header
  document.getElementById('sbo-icon').textContent = d.icon;
  document.getElementById('sbo-tag').textContent = d.tag;
  document.getElementById('sbo-board-name').textContent = d.name;

  // Lang toggle (only RBSE)
  const toggleEl = document.getElementById('sbo-lang-toggle');
  if (boardId === 'rbse') {
    toggleEl.style.display = 'flex';
    document.getElementById('sbo-lang-hi').classList.toggle('active', _sbo_lang === 'hi');
    document.getElementById('sbo-lang-en').classList.toggle('active', _sbo_lang === 'en');
  } else {
    toggleEl.style.display = 'none';
  }

  // Hero
  document.getElementById('sbo-eyebrow').textContent = L.eyebrow;
  document.getElementById('sbo-headline').textContent = L.headline;
  document.getElementById('sbo-sub').textContent = L.sub;

  // AI Era Section
  const ai = boardId === 'rbse' ? { heading: L.ai_heading, points: L.ai_points } : d.ai_era;
  document.getElementById('sbo-ai-heading').textContent = ai.heading;
  document.getElementById('sbo-ai-points').innerHTML = ai.points.map(p => `
    <div style="border:1px solid rgba(255,255,255,0.08);padding:1.2rem;background:rgba(255,255,255,0.015);display:flex;gap:0.9rem;align-items:flex-start;">
      <div style="font-size:1.5rem;flex-shrink:0;">${p.icon}</div>
      <div>
        <div style="font-size:0.85rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">${p.title}</div>
        <div style="font-size:0.78rem;color:#D4DFF0;line-height:1.65;">${p.body}</div>
      </div>
    </div>`).join('');

  // Stats
  document.getElementById('sbo-stats').innerHTML = L.stats.map(s => `
    <div style="border:1px solid rgba(255,255,255,0.08);padding:1.2rem;text-align:center;background:rgba(255,255,255,0.015);">
      <div style="font-family:'Cormorant Garamond',serif;font-size:1.9rem;color:${d.accent};font-weight:700;line-height:1;margin-bottom:0.4rem;">${s.num}</div>
      <div style="font-size:0.72rem;color:#D4DFF0;line-height:1.5;">${s.label}</div>
    </div>`).join('');

  // Why vital
  document.getElementById('sbo-why').textContent = L.why;

  // K-12 Stages
  _renderStages(boardId, L);

  // Modules
  document.getElementById('sbo-modules').innerHTML = L.modules.map(m => `
    <div style="border:1px solid rgba(255,255,255,0.08);padding:1.2rem;background:rgba(255,255,255,0.015);">
      <div style="font-family:'Cormorant Garamond',serif;font-size:1rem;color:#FFFFFF;margin-bottom:0.4rem;">${m.title}</div>
      <div style="font-size:0.78rem;color:#D4DFF0;line-height:1.6;">${m.desc}</div>
    </div>`).join('');

  // NEP pills
  document.getElementById('sbo-nep').innerHTML = L.nep.map(p => `
    <span style="font-size:0.68rem;border:1px solid rgba(232,200,122,0.3);color:#E8C87A;padding:0.3rem 0.7rem;letter-spacing:0.05em;">✓ ${p}</span>`).join('');

  // Principal Kit
  const kit = L.kit;
  document.getElementById('sbo-kit').innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.8rem;">
      ${[
        ['⏱', boardId==='cbse'?'Time Commitment':'समय', kit.time],
        ['💰', boardId==='cbse'?'Investment':'लागत', kit.cost],
        ['👩‍🏫', boardId==='cbse'?'Teacher Training':'Teacher Training', kit.training],
        ['👨‍👩‍👧', boardId==='cbse'?'Parent Communication':'Parents', kit.parent],
        ['📈', boardId==='cbse'?'Expected Result':'परिणाम', kit.result]
      ].map(([icon,label,val]) => `
        <div style="border:1px solid rgba(255,255,255,0.06);padding:0.9rem;background:rgba(255,255,255,0.01);">
          <div style="font-size:0.6rem;letter-spacing:0.12em;text-transform:uppercase;color:#E8C87A;margin-bottom:0.3rem;">${icon} ${label}</div>
          <div style="font-size:0.78rem;color:#D4DFF0;line-height:1.5;">${val}</div>
        </div>`).join('')}
    </div>`;

  // Fee
  document.getElementById('sbo-fee-pilot').textContent = d.pilot || (boardId==='rbse'?'₹35,000 / year':'');
  document.getElementById('sbo-fee-std').textContent = d.standard || (boardId==='rbse'?'₹1,25,000 / year':'');

  // CTA
  document.getElementById('sbo-cta1').textContent = L.cta1;
  document.getElementById('sbo-cta2').textContent = L.cta2;

  _sbo_active_stage = null;

  // Render parents section
  const sboLang = (boardId === 'rbse') ? _sbo_lang : 'en';
  renderSchoolParents(sboLang);
}

function _renderStages(boardId, L) {
  const d = SCHOOL_DATA[boardId];
  const stageColors = ['rgba(74,144,226,0.12)','rgba(80,200,120,0.12)','rgba(201,168,76,0.12)','rgba(255,123,84,0.12)','rgba(155,89,182,0.12)'];
  const stageBorders = ['rgba(74,144,226,0.35)','rgba(80,200,120,0.35)','rgba(201,168,76,0.35)','rgba(255,123,84,0.35)','rgba(155,89,182,0.35)'];
  const stageAccents = ['#4A90E2','#50C878','#C9A84C','#FF7B54','#9B59B6'];

  document.getElementById('sbo-stages').innerHTML = L.stages.map((s, i) => `
    <div onclick="toggleStageDetail(${i},'${boardId}')"
      style="border:1px solid ${stageBorders[i]};padding:1rem 0.8rem;background:${stageColors[i]};text-align:center;cursor:pointer;transition:all 0.2s;"
      id="sbo-stage-card-${i}"
      onmouseover="this.style.transform='translateY(-2px)'"
      onmouseout="this.style.transform='translateY(0)'">
      <div style="font-size:1.3rem;margin-bottom:0.4rem;">${s.name}</div>
      <div style="font-size:0.6rem;color:${stageAccents[i]};letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.5rem;">${s.classes}</div>
      <div style="font-size:0.78rem;color:#FFFFFF;font-weight:600;margin-bottom:0.3rem;">${s.skill}</div>
      <div style="font-size:0.68rem;color:#D4DFF0;line-height:1.4;">${s.detail}</div>
      <div style="margin-top:0.6rem;font-size:0.62rem;color:${stageAccents[i]};letter-spacing:0.08em;">Tap to explore ↓</div>
    </div>`).join('');

  document.getElementById('sbo-stage-detail').innerHTML = '';
}

function toggleStageDetail(idx, boardId) {
  const L = _sboLang(boardId);
  const d = SCHOOL_DATA[boardId];
  const s = L.stages[idx];
  const lesson = (TPO_LESSONS[boardId] || {})[idx] || null;
  const stageAccents = ['#4A90E2','#50C878','#C9A84C','#FF7B54','#9B59B6'];
  const acc = stageAccents[idx];
  const detailEl = document.getElementById('sbo-stage-detail');

  if (_sbo_active_stage === idx) {
    detailEl.style.maxHeight = '0';
    setTimeout(() => { detailEl.innerHTML = ''; detailEl.style.maxHeight = ''; }, 300);
    _sbo_active_stage = null;
    return;
  }
  _sbo_active_stage = idx;

  if (!lesson) {
    detailEl.innerHTML = `
      <div style="border:1px solid ${acc}44;padding:1.4rem;background:rgba(255,255,255,0.02);">
        <div style="font-size:0.78rem;color:#D4DFF0;">${s.detail || ''}</div>
      </div>`;
    return;
  }

  const isRbse = boardId === 'rbse';

  detailEl.innerHTML = `
    <div style="border:1px solid ${acc}55;background:rgba(0,0,0,0.25);overflow:hidden;animation:fadeDown 0.3s ease;">

      <!-- Identity Banner -->
      <div style="background:${acc}22;border-bottom:1px solid ${acc}44;padding:1rem 1.4rem;display:flex;align-items:center;gap:0.8rem;">
        <div style="font-size:1.4rem;">${s.name ? s.name.split(' ')[0] : s.emoji || ''}</div>
        <div>
          <div style="font-size:0.6rem;letter-spacing:0.18em;text-transform:uppercase;color:${acc};margin-bottom:0.15rem;">${isRbse ? 'इस stage की पहचान' : 'Stage Identity'}</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#FFFFFF;font-style:italic;">"${lesson.identity}"</div>
        </div>
      </div>

      <div style="padding:1.4rem;display:grid;gap:1.2rem;">

        <!-- Philosophy -->
        <div>
          <div style="font-size:0.58rem;letter-spacing:0.18em;text-transform:uppercase;color:${acc};margin-bottom:0.5rem;">${isRbse ? '🧭 GITA की सोच' : '🧭 Core Philosophy'}</div>
          <p style="font-size:0.85rem;color:#FFFFFF;line-height:1.8;margin:0;font-style:italic;">${lesson.philosophy}</p>
        </div>

        <!-- Real Example -->
        <div style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);padding:1.2rem;">
          <div style="font-size:0.58rem;letter-spacing:0.18em;text-transform:uppercase;color:${acc};margin-bottom:0.8rem;">${isRbse ? '📖 असली उदाहरण' : '📖 Real Example'}</div>
          <div style="font-size:0.78rem;color:#B8C8E0;line-height:1.75;margin-bottom:0.6rem;padding-bottom:0.6rem;border-bottom:1px solid rgba(255,255,255,0.05);">${lesson.example_scene}</div>
          <div style="font-size:0.82rem;color:#FFFFFF;line-height:1.8;margin-bottom:0.6rem;">${lesson.example_after}</div>
          <div style="font-size:0.78rem;color:${acc};font-style:italic;line-height:1.6;">→ ${lesson.example_insight}</div>
        </div>

        <!-- TPO Tool -->
        <div style="background:${acc}11;border:1px solid ${acc}33;padding:1.2rem;">
          <div style="font-size:0.58rem;letter-spacing:0.18em;text-transform:uppercase;color:${acc};margin-bottom:0.6rem;">${isRbse ? '🛠 TPO Tool' : '🛠 TPO Tool'}</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:1rem;color:#FFFFFF;margin-bottom:0.4rem;">${lesson.tool_name}</div>
          <div style="font-size:0.8rem;color:#D4DFF0;line-height:1.7;margin-bottom:0.7rem;">${lesson.tool_desc}</div>
          <div style="border-top:1px solid ${acc}33;padding-top:0.7rem;">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:${acc};margin-bottom:0.35rem;">${isRbse ? 'Classroom में कैसे करें' : 'In the Classroom'}</div>
            <div style="font-size:0.78rem;color:#B8C8E0;line-height:1.7;">${lesson.tool_class}</div>
          </div>
        </div>

        <!-- Before → After -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.8rem;">
          <div style="border:1px solid rgba(255,80,80,0.2);padding:1rem;background:rgba(255,80,80,0.04);">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:#FF6B6B;margin-bottom:0.5rem;">${isRbse ? '⚠ TPO से पहले' : '⚠ Before TPO'}</div>
            <div style="font-size:0.78rem;color:#D4DFF0;line-height:1.65;">${lesson.before}</div>
          </div>
          <div style="border:1px solid ${acc}44;padding:1rem;background:${acc}0A;">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:${acc};margin-bottom:0.5rem;">${isRbse ? '✓ TPO के बाद' : '✓ After TPO'}</div>
            <div style="font-size:0.78rem;color:#FFFFFF;line-height:1.65;">${lesson.after}</div>
          </div>
        </div>

        <!-- 3-column: Parent / Teacher / Board -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.8rem;">
          <div style="border:1px solid rgba(255,255,255,0.06);padding:1rem;">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:#E8C87A;margin-bottom:0.5rem;">${isRbse ? '👨‍👩‍👧 Parents के लिए' : '👨‍👩‍👧 For Parents'}</div>
            <div style="font-size:0.75rem;color:#D4DFF0;line-height:1.65;">${lesson.parent}</div>
          </div>
          <div style="border:1px solid rgba(255,255,255,0.06);padding:1rem;">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:#E8C87A;margin-bottom:0.5rem;">${isRbse ? '👩‍🏫 Teacher Note' : '👩‍🏫 Teacher Note'}</div>
            <div style="font-size:0.75rem;color:#D4DFF0;line-height:1.65;">${lesson.teacher}</div>
          </div>
          <div style="border:1px solid rgba(255,255,255,0.06);padding:1rem;">
            <div style="font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:#E8C87A;margin-bottom:0.5rem;">${isRbse ? '📚 Board Mapping' : '📚 Board Mapping'}</div>
            ${(lesson.board || []).map(b => `<div style="font-size:0.72rem;color:#D4DFF0;padding:0.15rem 0;border-bottom:1px solid rgba(255,255,255,0.04);">→ ${b}</div>`).join('')}
          </div>
        </div>

        <!-- Outcome -->
        <div style="background:rgba(232,200,122,0.05);border:1px solid rgba(232,200,122,0.2);padding:1rem 1.2rem;display:flex;gap:0.8rem;align-items:flex-start;">
          <div style="color:#E8C87A;font-size:1.1rem;flex-shrink:0;">🎯</div>
          <div>
            <div style="font-size:0.58rem;letter-spacing:0.18em;text-transform:uppercase;color:#E8C87A;margin-bottom:0.3rem;">${isRbse ? 'Stage Outcome' : 'Stage Outcome'}</div>
            <div style="font-size:0.82rem;color:#FFFFFF;line-height:1.7;">${lesson.outcome}</div>
          </div>
        </div>

        <!-- Collapse button -->
        <div style="text-align:center;padding-top:0.4rem;">
          <button onclick="toggleStageDetail(${idx},'${boardId}')" style="background:transparent;border:1px solid rgba(255,255,255,0.15);color:#D4DFF0;padding:0.5rem 1.4rem;font-size:0.72rem;cursor:pointer;letter-spacing:0.08em;">${isRbse ? '▲ बंद करें' : '▲ Collapse'}</button>
        </div>

      </div>
    </div>`;

  setTimeout(() => detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}


function sboSwitchLang(lang) {
  _sbo_lang = lang;
  _renderSchoolBoard('rbse');
}

function closeSchoolBoard() {
  document.getElementById('school-board-overlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}





function renderSchoolParents(lang) {
  const el = document.getElementById('sbo-parents-section');
  if(!el) return;
  const isHi = (lang === 'hi');
  const p = isHi ? PT.hi : PT.en;
  
  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:0.8rem;">
      <div style="flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent);"></div>
      <div style="text-align:center;padding:0.8rem 2rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);">
        <div style="font-size:1rem;font-weight:700;color:#C9A84C;letter-spacing:0.15em;">${p.dividerLabel}</div>
        <div style="font-size:0.88rem;color:#8A97B8;margin-top:0.3rem;">${p.dividerSub}</div>
      </div>
      <div style="flex:1;height:1px;background:linear-gradient(to left,transparent,rgba(201,168,76,0.4),transparent);"></div>
    </div>
    <div style="text-align:center;padding:2.5rem 2rem;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);margin-bottom:1.5rem;">
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.2rem,2.5vw,1.7rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.2rem,2.5vw,1.7rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote2}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.2rem,2.5vw,1.7rem);color:#fff;line-height:1.7;font-weight:600;">${p.heroQuote3}</p>
      <div style="width:50px;height:1px;background:rgba(201,168,76,0.4);margin:1.2rem auto;"></div>
      <p style="font-size:1.05rem;color:#B8C8E0;line-height:1.8;">${p.heroSub}</p>
    </div>
    ${p.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.2rem 2.5rem;margin-bottom:1.5rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2rem);font-weight:300;color:#fff;line-height:1.45;margin-bottom:1.4rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('')}`;
}

function scrollToSchoolParents() {
  const overlay = document.getElementById('school-board-overlay');
  const doScroll = () => {
    const el = document.getElementById('sbo-parents-section');
    if(el) overlay.scrollTop = el.offsetTop - 60;
  };
  if(!overlay || overlay.style.display === 'none' || overlay.style.display === '') {
    openSchoolBoard('cbse');
    setTimeout(doScroll, 900);
  } else {
    doScroll();
  }
}
function setSboParentsLang(lang) {
  renderSchoolParents(lang);
  const enBtn = document.getElementById('sboPAEN');
  const hiBtn = document.getElementById('sboPAHI');
  if(enBtn && hiBtn) {
    enBtn.style.background = lang === 'en' ? '#C9A84C' : 'transparent';
    enBtn.style.color      = lang === 'en' ? '#060f1e' : '#8A97B8';
    hiBtn.style.background = lang === 'hi' ? '#C9A84C' : 'transparent';
    hiBtn.style.color      = lang === 'hi' ? '#060f1e' : '#8A97B8';
  }
  // Scroll to parents after re-render
  const ov = document.getElementById('school-board-overlay');
  const el = document.getElementById('sbo-parents-section');
  if(ov && el) setTimeout(() => { ov.scrollTop = el.offsetTop - 60; }, 50);
}


document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSchoolBoard();
});

/* --- chunk --- */

// ── Academy Topic Dynamic Renderer ──────────────────────
let _acOpenTopic = null;

function acToggleTopic(num, el) {
  const detail = document.getElementById('ac-td-' + num);
  if (!detail) return;

  // Close if already open
  if (_acOpenTopic === num) {
    detail.classList.remove('open');
    detail.innerHTML = '';
    _acOpenTopic = null;
    return;
  }

  // Close previous
  if (_acOpenTopic !== null) {
    const prev = document.getElementById('ac-td-' + _acOpenTopic);
    if (prev) { prev.classList.remove('open'); prev.innerHTML = ''; }
  }
  _acOpenTopic = num;

  const t = ACADEMY_TOPICS[num];
  if (!t) return;

  const acc = t.module_color || '#C9A84C';
  const mId = 'ac-td-' + num;

  detail.innerHTML = `
    <div class="ac-topic-inner">

      <!-- Hook -->
      <div class="ac-td-section" style="padding-top:14px;border-top:1px solid rgba(255,255,255,0.05);">
        <div class="ac-td-hook">"${t.hook}"</div>
        <div class="ac-td-text-hi">${t.hook_hi}</div>
      </div>

      <!-- Pain -->
      <div class="ac-td-section">
        <div class="ac-td-label" style="color:${acc};">
          <span>⚡</span>${num <= 5 ? 'THE REAL PROBLEM' : num <= 9 ? 'THE COST' : 'THE TRAP'}
        </div>
        <div class="ac-td-text">${t.pain}</div>
        <div class="ac-td-text-hi">${t.pain_hi}</div>
      </div>

      <!-- Insight -->
      <div class="ac-td-section">
        <div class="ac-td-label" style="color:${acc};">
          <span>🔭</span>GITA'S DEEPER INSIGHT
        </div>
        <div class="ac-td-text">${t.insight}</div>
        <div class="ac-td-text-hi">${t.insight_hi}</div>
      </div>

      <!-- Tool -->
      <div class="ac-td-section ac-td-tool-box">
        <div class="ac-td-label" style="color:${acc};"><span>🛠</span>THE TOOL</div>
        <div class="ac-td-tool-name">${t.tool_name}</div>
        <div class="ac-td-text">${t.tool_desc}</div>
        <div class="ac-td-text-hi">${t.tool_desc_hi}</div>
      </div>

      <!-- Before / After -->
      <div class="ac-td-before-after">
        <div class="ac-td-before">
          <div class="ac-td-ba-label" style="color:#FF6B6B;">⚠ Before</div>
          <div class="ac-td-ba-text">${t.before}</div>
        </div>
        <div class="ac-td-after" style="background:${acc}0D;border:1px solid ${acc}33;">
          <div class="ac-td-ba-label" style="color:${acc};">✓ After GITA</div>
          <div class="ac-td-ba-text" style="color:rgba(244,240,232,0.9);">${t.after}</div>
        </div>
      </div>

      <!-- Real Example -->
      <div class="ac-td-section">
        <div class="ac-td-label" style="color:${acc};"><span>📖</span>REAL CASE</div>
        <div class="ac-td-text">${t.example}</div>
        <div class="ac-td-text-hi">${t.example_hi}</div>
      </div>

      <!-- GITA Insight -->
      <div class="ac-td-gita">
        <div class="ac-td-label">✦ GITA INSIGHT</div>
        <div class="ac-td-text">"${t.gita_insight}"</div>
        <div class="ac-td-text-hi">${t.gita_insight_hi}</div>
      </div>

      <!-- Connects To -->
      <div class="ac-td-section" style="margin-top:10px;">
        <div class="ac-td-label" style="color:rgba(138,151,184,0.5);">
          <span>🔗</span>CONNECTS TO
        </div>
        <div class="ac-td-connects">
          ${(t.connects_to || []).map(n => {
            const ct = ACADEMY_TOPICS[n];
            return ct ? `<span class="ac-td-connect-pill" onclick="event.stopPropagation();acToggleTopic(${n},null)">Topic ${n}: ${ct.en.split('—')[0].split('&')[0].trim().substring(0,28)}…</span>` : '';
          }).join('')}
        </div>
      </div>

      <!-- Collapse -->
      <div style="text-align:right;padding-top:6px;">
        <button onclick="event.stopPropagation();acToggleTopic(${num},null)" class="ac-topic-toggle-btn" style="margin-left:0;">▲ Collapse</button>
      </div>

    </div>`;

  detail.classList.add('open');
  setTimeout(() => detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

// Handle topic-card-inner topics (5,6,7,8,9 that use cmToggleInner)
// Wrap them so clicking also loads dynamic content
function acInnerToggle(domId, topicNum) {
  cmToggleInner(domId);
  if (topicNum && ACADEMY_TOPICS[topicNum]) {
    const detail = document.getElementById('ac-td-' + topicNum);
    if (detail && !detail.classList.contains('open')) {
      // Content already in inner-body, just open detail panel below
      acToggleTopic(topicNum, null);
    }
  }
}

// ── Course Map Functions ──
function cmToggle(header) {
    const module = header.parentElement;
    module.classList.toggle('open');
  }
  function cmToggleInner(id) {
    document.getElementById(id).classList.toggle('open');
  }
  function cmSwitchFw(fw) {
    document.querySelectorAll('.fw-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.fw-panel').forEach(p => p.classList.remove('active'));
    document.querySelector('[data-fw="'+fw+'"]').classList.add('active');
    document.getElementById('fw-'+fw).classList.add('active');
  }




// ============================================================
// COLLEGE OVERLAY — BILINGUAL JS RENDER ENGINE
// ============================================================
let collegeLang = 'en';

// Parents cards data — add to both EN and HI CT objects
const PARENTS_EN = [
  {
    label: "👨‍👩‍👧 For Parents", labelColor: "#C9A84C",
    heading: '"सब्ज़ी में 5 रुपये बचाने के लिए<br>10 दुकानें घूमते हैं —<br><em style=\'color:#C9A84C\'>बच्चे की सोच में जो लाखों का नुकसान हो रहा है, वो दिखता ही नहीं।"</em>',
    border: "rgba(201,168,76,0.4)",
    isDivider: true,
    content: `
      <p class="co-body" style="margin-bottom:0.5rem;">क्योंकि <strong style="color:#fff">छोटी सोच, बड़े नुकसान को invisible बना देती है।</strong></p>
      <p class="co-body-sm" style="color:#A0B0CC;">यह section उन parents के लिए है जो सच में चाहते हैं कि उनका बच्चा सिर्फ परीक्षा नहीं — ज़िंदगी की हर परीक्षा पास करे।</p>`
  },
  {
    label: "📖 Real Education", labelColor: "#C9A84C",
    heading: "Degree मिली — शिक्षा नहीं।",
    border: "rgba(201,168,76,0.18)",
    content: `
      <div class="co-quote"><p>"जब PhD holder चपरासी के लिए apply करता है —<br>problem degree की नहीं।<br>Problem यह है कि <strong style='color:#C9A84C'>degree ने सोचना नहीं सिखाया।</strong>"</p></div>
      <div style="margin:1.5rem 0;">
        <div style="font-size:0.85rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:1rem;">वास्तविक शिक्षा इंसान को बनाती है:</div>
        <div class="co-three-col" style="gap:0.8rem;">
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">⚖️</div>
            <div style="font-size:1rem;color:#fff;font-weight:500;">नैतिक</div>
            <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सही-गलत की समझ</div>
          </div>
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">🧠</div>
            <div style="font-size:1rem;color:#fff;font-weight:500;">विवेकशील</div>
            <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सोचकर निर्णय लेना</div>
          </div>
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;">
            <div style="font-size:1.5rem;margin-bottom:0.4rem;">💡</div>
            <div style="font-size:1rem;color:#fff;font-weight:500;">साहसी</div>
            <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सच बोलने की हिम्मत</div>
          </div>
        </div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">यही असली शिक्षा है — और यही सबसे ज़्यादा missing है।</strong></p></div>`
  },
  {
    label: "🪞 Social Paradox", labelColor: "#7B6CF6",
    heading: "किस्मत को दोष, सिस्टम को दोष —<br>सवाल किसी ने नहीं पूछा।",
    border: "rgba(123,108,246,0.2)",
    content: `
      <p class="co-body" style="margin-bottom:1.5rem;">लाखों खर्च हुए। साल बीते। Result: बेरोज़गारी। फिर भी school-college से <strong style="color:#fff">कोई सवाल नहीं।</strong></p>
      <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.5rem;">
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>किस्मत को दोष देते हैं</span></div>
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>सरकार को दोष देते हैं</span></div>
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>सिस्टम को दोष देते हैं</span></div>
      </div>
      <div style="padding:1.5rem 1.8rem;background:rgba(201,168,76,0.08);border:2px solid rgba(201,168,76,0.3);text-align:center;margin-bottom:1.2rem;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.7;font-style:italic;">क्योंकि सवाल पूछना<br><strong style="color:#C9A84C;">उन्हें सिखाया ही नहीं गया।</strong></p>
      </div>
      <p class="co-body-sm">और यही GITA बदलना चाहता है — सवाल पूछने की हिम्मत, सोचने की आदत।</p>`
  },
  {
    label: "🤖 AI Reality", labelColor: "#FF7B54",
    heading: "जब AI exam pass करा सकता है —<br>तो लाखों की फीस किस लिए?",
    border: "rgba(255,100,60,0.2)",
    content: `
      <div class="co-two-col" style="margin-bottom:1.5rem;">
        <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
          <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:1rem;">AI कर सकता है 🤖</div>
          <p class="co-body-sm">✓ Facts और answers देना</p>
          <p class="co-body-sm">✓ Assignments लिखना</p>
          <p class="co-body-sm">✓ Exam की तैयारी</p>
          <p class="co-body-sm">✓ Information compile करना</p>
        </div>
        <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
          <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:1rem;">AI नहीं कर सकता 🧠</div>
          <p class="co-body-sm">✗ सोचना और judge करना</p>
          <p class="co-body-sm">✗ Life decisions लेना</p>
          <p class="co-body-sm">✗ Wisdom और values देना</p>
          <p class="co-body-sm">✗ Failure से सीखना</p>
        </div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">भविष्य में वही जीतेगा जो सोच सकता है</strong> — जानकारी रखने वाला नहीं।</p></div>`
  },
  {
    label: "⚠ Hard Truth", labelColor: "#ff8080",
    heading: "एक और degree — एक और queue।",
    border: "rgba(255,80,80,0.25)",
    content: `
      <p class="co-body" style="margin-bottom:1.5rem;">भारत में <strong style="color:#ff8080;">PhD और BTech holders</strong> सरकारी नौकरी में चपरासी के लिए apply कर रहे हैं। यह खबर नहीं — यह हकीकत है।</p>
      <div class="co-quote" style="border-left-color:#ff8080;background:rgba(255,80,80,0.05);"><p style="color:#fff;">"यह हकीकत हर उस parent के लिए warning है जो सोचता है — <strong style='color:#ff8080;'>'बस अच्छे marks आ जाएं।'</strong>"</p></div>
      <div style="margin-top:1.5rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;">Marks career नहीं बनाते।<br><strong style="color:#C9A84C;">Thinking career बनाती है।</strong></p>
      </div>`
  },
  {
    label: "🔍 Parent Audit", labelColor: "#C9A84C",
    heading: "आप बच्चे में जो चाहते हैं —<br>क्या वो खुद आप में है?",
    border: "rgba(201,168,76,0.25)",
    content: `
      <p class="co-body-sm" style="margin-bottom:1.5rem;color:#A0B0CC;">5 uncomfortable सवाल — ईमानदारी से जवाब दें:</p>
      <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.8rem;">
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
          <p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">१. क्या आपकी career advice <strong style="color:#fff">2025 की reality</strong> पर है — या 1995 की?</p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
          <p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">२. क्या आप बच्चे की हर बात सुनते हैं — या <strong style="color:#fff">सिर्फ marks देखते हैं?</strong></p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
          <p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">३. क्या आप खुद <strong style="color:#fff">failure को accept</strong> करते हैं?</p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
          <p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">४. क्या आप <strong style="color:#fff">सवाल पूछना encourage</strong> करते हैं — या "बस पढ़ो" कहते हैं?</p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
          <p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">५. क्या आप खुद <strong style="color:#fff">नई चीज़ें सीखते हैं?</strong></p>
        </div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">GITA सिर्फ बच्चे को नहीं — पूरे परिवार की thinking को upgrade करता है।</strong></p></div>`
  },
  {
    label: "💡 GITA for Families", labelColor: "#50C878",
    heading: "हम academic परीक्षा नहीं —<br>जीवन की हर परीक्षा के लिए तैयार करते हैं।",
    border: "rgba(80,200,120,0.2)",
    content: `
      <div style="display:flex;flex-direction:column;gap:0;">
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Thinking Audit</div><div class="co-timeline-text">बच्चे और parent <strong style="color:#fff">दोनों का</strong> — real picture सामने आती है</div></div></div>
        <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);"></div>
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Gap Identify</div><div class="co-timeline-text">Actual vs expected thinking level — <strong style="color:#fff">honest assessment</strong></div></div></div>
        <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);"></div>
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">3</div><div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div><div class="co-timeline-text">Measurable, documented improvement — <strong style="color:#fff">results जो दिखते हैं</strong></div></div></div>
      </div>
      <div style="margin-top:1.5rem;padding:1.2rem 1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
        <p class="co-body-sm" style="color:#50C878;">हम वो नहीं पढ़ाते जो <em>exam में आता है</em> — हम वो सिखाते हैं जो <strong style="color:#fff">ज़िंदगी में काम आता है।</strong></p>
      </div>`
  },
  {
    label: "🌍 Bigger Picture", labelColor: "#4A90E2",
    heading: "एक सोचने वाला बच्चा —<br>एक बेहतर देश।",
    border: "rgba(74,144,226,0.2)",
    content: `
      <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1.8rem;">
        <div style="padding:1rem 1.3rem;background:rgba(255,255,255,0.02);border-left:3px solid rgba(201,168,76,0.4);">
          <p class="co-body">एक <strong style="color:#fff">शिक्षित</strong> व्यक्ति अपना जीवन बदल सकता है।</p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(255,255,255,0.02);border-left:3px solid #C9A84C;">
          <p class="co-body">एक <strong style="color:#C9A84C;">सोचने वाला</strong> व्यक्ति समाज बदल सकता है।</p>
        </div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.06);border-left:3px solid #C9A84C;">
          <p class="co-body">और जब समाज बदलता है — <strong style="color:#C9A84C;">देश बदलता है।</strong></p>
        </div>
      </div>
      <div style="padding:2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;margin-bottom:1.5rem;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;font-style:italic;margin-bottom:1.2rem;">"आज एक सवाल खुद से पूछिए —<br>क्या आपका बच्चा <strong style='color:#C9A84C'>परीक्षा</strong> के लिए तैयार हो रहा है,<br>या <strong style='color:#C9A84C'>ज़िंदगी</strong> के लिए?"</p>
        <button onclick="openContact();closeCollegeOverlay();" style="background:#C9A84C;color:#060f1e;border:none;padding:1.1rem 2.5rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">GITA से जुड़ें →</button>
      </div>`
  }
];

// Hindi version
const PARENTS_HI = [
  {
    label: "👨‍👩‍👧 माता-पिता के लिए", labelColor: "#C9A84C",
    heading: '"सब्ज़ी में 5 रुपये बचाने के लिए<br>10 दुकानें घूमते हैं —<br><em style=\'color:#C9A84C\'>बच्चे की सोच में जो लाखों का नुकसान हो रहा है, वो दिखता ही नहीं।"</em>',
    border: "rgba(201,168,76,0.4)",
    isDivider: true,
    content: `
      <p class="co-body" style="margin-bottom:0.5rem;">क्योंकि <strong style="color:#fff">छोटी सोच, बड़े नुकसान को invisible बना देती है।</strong></p>
      <p class="co-body-sm" style="color:#A0B0CC;">यह section उन माता-पिता के लिए है जो सच में चाहते हैं कि उनका बच्चा सिर्फ परीक्षा नहीं — ज़िंदगी की हर परीक्षा पास करे।</p>`
  },
  {
    label: "📖 असली शिक्षा", labelColor: "#C9A84C",
    heading: "Degree मिली — शिक्षा नहीं।",
    border: "rgba(201,168,76,0.18)",
    content: `
      <div class="co-quote"><p>"जब PhD holder चपरासी के लिए apply करता है —<br>problem degree की नहीं।<br>Problem यह है कि <strong style='color:#C9A84C'>degree ने सोचना नहीं सिखाया।</strong>"</p></div>
      <div style="margin:1.5rem 0;">
        <div style="font-size:0.85rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:1rem;">वास्तविक शिक्षा इंसान को बनाती है:</div>
        <div class="co-three-col" style="gap:0.8rem;">
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;"><div style="font-size:1.5rem;margin-bottom:0.4rem;">⚖️</div><div style="font-size:1rem;color:#fff;font-weight:500;">नैतिक</div><div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सही-गलत की समझ</div></div>
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;"><div style="font-size:1.5rem;margin-bottom:0.4rem;">🧠</div><div style="font-size:1rem;color:#fff;font-weight:500;">विवेकशील</div><div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सोचकर निर्णय लेना</div></div>
          <div style="padding:1rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.2);text-align:center;"><div style="font-size:1.5rem;margin-bottom:0.4rem;">💡</div><div style="font-size:1rem;color:#fff;font-weight:500;">साहसी</div><div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">सच बोलने की हिम्मत</div></div>
        </div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">यही असली शिक्षा है — और यही सबसे ज़्यादा missing है।</strong></p></div>`
  },
  {
    label: "🪞 सामाजिक विरोधाभास", labelColor: "#7B6CF6",
    heading: "किस्मत को दोष, सिस्टम को दोष —<br>सवाल किसी ने नहीं पूछा।",
    border: "rgba(123,108,246,0.2)",
    content: `
      <p class="co-body" style="margin-bottom:1.5rem;">लाखों खर्च हुए। साल बीते। Result: बेरोज़गारी। फिर भी school-college से <strong style="color:#fff">कोई सवाल नहीं।</strong></p>
      <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.5rem;">
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>किस्मत को दोष देते हैं</span></div>
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>सरकार को दोष देते हैं</span></div>
        <div class="co-checklist-item" style="border-left:2px solid #ff8080;"><span class="co-checklist-icon" style="color:#ff8080;">✗</span><span>सिस्टम को दोष देते हैं</span></div>
      </div>
      <div style="padding:1.5rem 1.8rem;background:rgba(201,168,76,0.08);border:2px solid rgba(201,168,76,0.3);text-align:center;margin-bottom:1.2rem;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.7;font-style:italic;">क्योंकि सवाल पूछना<br><strong style="color:#C9A84C;">उन्हें सिखाया ही नहीं गया।</strong></p>
      </div>
      <p class="co-body-sm">और यही GITA बदलना चाहता है।</p>`
  },
  {
    label: "🤖 AI की सच्चाई", labelColor: "#FF7B54",
    heading: "जब AI exam pass करा सकता है —<br>तो लाखों की फीस किस लिए?",
    border: "rgba(255,100,60,0.2)",
    content: `
      <div class="co-two-col" style="margin-bottom:1.5rem;">
        <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
          <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:1rem;">AI कर सकता है 🤖</div>
          <p class="co-body-sm">✓ Facts और answers देना</p>
          <p class="co-body-sm">✓ Assignments लिखना</p>
          <p class="co-body-sm">✓ Exam की तैयारी</p>
          <p class="co-body-sm">✓ Information compile करना</p>
        </div>
        <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
          <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:1rem;">AI नहीं कर सकता 🧠</div>
          <p class="co-body-sm">✗ सोचना और judge करना</p>
          <p class="co-body-sm">✗ Life decisions लेना</p>
          <p class="co-body-sm">✗ Wisdom और values देना</p>
          <p class="co-body-sm">✗ Failure से सीखना</p>
        </div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">भविष्य में वही जीतेगा जो सोच सकता है</strong> — जानकारी रखने वाला नहीं।</p></div>`
  },
  {
    label: "⚠ कड़वी सच्चाई", labelColor: "#ff8080",
    heading: "एक और degree — एक और queue।",
    border: "rgba(255,80,80,0.25)",
    content: `
      <p class="co-body" style="margin-bottom:1.5rem;">भारत में <strong style="color:#ff8080;">PhD और BTech holders</strong> सरकारी नौकरी में चपरासी के लिए apply कर रहे हैं। यह खबर नहीं — यह हकीकत है।</p>
      <div class="co-quote" style="border-left-color:#ff8080;background:rgba(255,80,80,0.05);"><p style="color:#fff;">"यह हकीकत हर उस parent के लिए warning है जो सोचता है — <strong style='color:#ff8080;'>'बस अच्छे marks आ जाएं।'</strong>"</p></div>
      <div style="margin-top:1.5rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;">Marks career नहीं बनाते।<br><strong style="color:#C9A84C;">Thinking career बनाती है।</strong></p>
      </div>`
  },
  {
    label: "🔍 माता-पिता का Audit", labelColor: "#C9A84C",
    heading: "आप बच्चे में जो चाहते हैं —<br>क्या वो खुद आप में है?",
    border: "rgba(201,168,76,0.25)",
    content: `
      <p class="co-body-sm" style="margin-bottom:1.5rem;color:#A0B0CC;">5 uncomfortable सवाल — ईमानदारी से जवाब दें:</p>
      <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.8rem;">
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;"><p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">१. क्या आपकी career advice <strong style="color:#fff">2025 की reality</strong> पर है — या 1995 की?</p></div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;"><p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">२. क्या आप बच्चे की हर बात सुनते हैं — या <strong style="color:#fff">सिर्फ marks देखते हैं?</strong></p></div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;"><p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">३. क्या आप खुद <strong style="color:#fff">failure को accept</strong> करते हैं?</p></div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;"><p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">४. क्या आप <strong style="color:#fff">सवाल पूछना encourage</strong> करते हैं — या "बस पढ़ो" कहते हैं?</p></div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;"><p style="font-size:1.05rem;color:#E8D4A0;line-height:1.6;">५. क्या आप खुद <strong style="color:#fff">नई चीज़ें सीखते हैं?</strong></p></div>
      </div>
      <div class="co-highlight"><p><strong style="color:#C9A84C;">GITA सिर्फ बच्चे को नहीं — पूरे परिवार की thinking को upgrade करता है।</strong></p></div>`
  },
  {
    label: "💡 परिवार के लिए GITA", labelColor: "#50C878",
    heading: "हम academic परीक्षा नहीं —<br>जीवन की हर परीक्षा के लिए तैयार करते हैं।",
    border: "rgba(80,200,120,0.2)",
    content: `
      <div style="display:flex;flex-direction:column;gap:0;">
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Thinking Audit</div><div class="co-timeline-text">बच्चे और parent <strong style="color:#fff">दोनों का</strong> — real picture सामने आती है</div></div></div>
        <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);"></div>
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Gap Identify</div><div class="co-timeline-text">Actual vs expected thinking level — <strong style="color:#fff">honest assessment</strong></div></div></div>
        <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);"></div>
        <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">3</div><div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div><div class="co-timeline-text">Measurable, documented improvement — <strong style="color:#fff">results जो दिखते हैं</strong></div></div></div>
      </div>
      <div style="margin-top:1.5rem;padding:1.2rem 1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
        <p class="co-body-sm" style="color:#50C878;">हम वो नहीं पढ़ाते जो <em>exam में आता है</em> — हम वो सिखाते हैं जो <strong style="color:#fff">ज़िंदगी में काम आता है।</strong></p>
      </div>`
  },
  {
    label: "🌍 बड़ी तस्वीर", labelColor: "#4A90E2",
    heading: "एक सोचने वाला बच्चा —<br>एक बेहतर देश।",
    border: "rgba(74,144,226,0.2)",
    content: `
      <div style="display:flex;flex-direction:column;gap:0.5rem;margin-bottom:1.8rem;">
        <div style="padding:1rem 1.3rem;background:rgba(255,255,255,0.02);border-left:3px solid rgba(201,168,76,0.4);"><p class="co-body">एक <strong style="color:#fff">शिक्षित</strong> व्यक्ति अपना जीवन बदल सकता है।</p></div>
        <div style="padding:1rem 1.3rem;background:rgba(255,255,255,0.02);border-left:3px solid #C9A84C;"><p class="co-body">एक <strong style="color:#C9A84C;">सोचने वाला</strong> व्यक्ति समाज बदल सकता है।</p></div>
        <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.06);border-left:3px solid #C9A84C;"><p class="co-body">और जब समाज बदलता है — <strong style="color:#C9A84C;">देश बदलता है।</strong></p></div>
      </div>
      <div style="padding:2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;margin-bottom:1.5rem;">
        <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;font-style:italic;margin-bottom:1.2rem;">"आज एक सवाल खुद से पूछिए —<br>क्या आपका बच्चा <strong style='color:#C9A84C'>परीक्षा</strong> के लिए तैयार हो रहा है,<br>या <strong style='color:#C9A84C'>ज़िंदगी</strong> के लिए?"</p>
        <button onclick="openContact();closeCollegeOverlay();" style="background:#C9A84C;color:#060f1e;border:none;padding:1.1rem 2.5rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">GITA से जुड़ें →</button>
      </div>`
  }
];


const CT = {
  en: {
    heroTag: "",
    heroL1: "India has <em style='color:#C9A84C'>39,000 colleges</em>.",
    heroL2: "None think like Stanford.",
    heroL3: "<em style='color:#C9A84C'>GITA is here to change that.</em>",
    heroSub: "This is not a program — this is India's <strong style='color:#D4DFF0'>systematic cognitive transformation</strong>. From Principal to student — when thinking changes, India changes.",
    cards: [
      {
        label: "🌍 Global Reality Check — For Leadership", labelColor: "#C9A84C",
        heading: "India's Global Education Vacuum —<br><em style='color:#C9A84C'>That No One Wants to See</em>",
        border: "rgba(201,168,76,0.3)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">3</div>
              <div class="co-stat-label">Indian Colleges<br>in QS Top 200</div>
              <div class="co-stat-sub">99%+ have zero global footprint</div>
            </div>
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">&lt;10%</div>
              <div class="co-stat-label">Research Impact<br>vs MIT Output</div>
              <div class="co-stat-sub">All Indian colleges combined</div>
            </div>
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">0</div>
              <div class="co-stat-label">Indian Colleges<br>in Global Top 50</div>
              <div class="co-stat-sub">QS Rankings 2025</div>
            </div>
          </div>
          <div style="margin-bottom:1.6rem;">
            <div class="co-tag" style="color:#C9A84C;">Thinking Culture Gap — Not Infrastructure</div>
            <div class="co-two-col">
              <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
                <div style="font-size:0.85rem;font-weight:700;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1rem;">MIT / Stanford / Harvard</div>
                <div class="co-body-sm">✓ Professor teaches <strong style="color:#fff">thinking first</strong> — subject second</div><br>
                <div class="co-body-sm">✓ Culture: <strong style="color:#fff">"Fail fast, think deep"</strong></div><br>
                <div class="co-body-sm">✓ Vision: <strong style="color:#fff">Solve world's hardest problems</strong></div><br>
                <div class="co-body-sm">✓ Faculty with global research networks</div>
              </div>
              <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
                <div style="font-size:0.85rem;font-weight:700;color:#ff8080;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1rem;">India's 39,000+ Colleges</div>
                <div class="co-body-sm">✗ Subject first — <strong style="color:#fff">thinking never</strong></div><br>
                <div class="co-body-sm">✗ Culture: <strong style="color:#fff">"Get marks, get rank"</strong></div><br>
                <div class="co-body-sm">✗ Vision: <strong style="color:#fff">Get NAAC A+, done</strong></div><br>
                <div class="co-body-sm">✗ Faculty isolated — zero global connect</div>
              </div>
            </div>
          </div>
          <div class="co-quote"><p>"A Principal who only thinks about NAAC A+ can never build a Stanford-level institution. NAAC A+ is a <strong style='color:#C9A84C'>compliance mindset</strong>. Global ranking is a <strong style='color:#C9A84C'>vision mindset</strong>."</p></div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA audits leadership thinking quality first</strong> — because an institution becomes exactly what its leader thinks.</p></div>`
      },
      {
        label: "⚠ Reality Check", labelColor: "#ff8080",
        heading: "3.5 Crore Graduates Every Year —<br>4 Out of 6 Have No Future",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div class="co-stat-num" style="color:#C9A84C;">38%</div>
              <div class="co-stat-label">Employability Rate</div>
              <div class="co-stat-sub">India Skills Report 2025</div>
            </div>
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">0.1%</div>
              <div class="co-stat-label">UPSC Success Rate</div>
              <div class="co-stat-sub">10 lakh+ applicants, 1,000 seats</div>
            </div>
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">15</div>
              <div class="co-stat-label">Prime Years Wasted</div>
              <div class="co-stat-sub">Avg. govt exam prep years</div>
            </div>
          </div>
          <p class="co-body">India has 39,000+ colleges and 3.5 crore students annually. Yet employability rate is just 38% — meaning <strong style="color:#ff8080;">19 out of 30 students</strong> in every classroom have an uncertain future. 70% have one plan: government job. But UPSC has 1,000 seats for 10 lakh+ applicants.</p>`
      },
      {
        label: "🔍 Root Cause", labelColor: "#7B6CF6",
        heading: "The Problem Is Not the Degree —<br>The Degree Never Taught Thinking",
        border: "rgba(123,108,246,0.2)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:0.7rem;">Critical Thinking ABSENT</div>
              <p class="co-body-sm">Accepts everything. Never questions.</p>
            </div>
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:0.7rem;">Problem-Solving ABSENT</div>
              <p class="co-body-sm">Freezes in new situations.</p>
            </div>
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:0.7rem;">Communication Thinking ABSENT</div>
              <p class="co-body-sm">Has thoughts. Cannot express them.</p>
            </div>
          </div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>BA student can recall history — cannot <strong style="color:#fff">analyze historical patterns</strong></span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>BSc student knows formulas — cannot <strong style="color:#fff">apply scientific reasoning</strong></span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>BCom student knows accounts — cannot <strong style="color:#fff">make financial decisions</strong></span></div>
          <div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);">
            <p class="co-body-sm" style="color:#A0A0F0;font-style:italic;">After AI, this gap is even bigger — AI can give facts. It cannot give thinking.</p>
          </div>`
      },
      {
        label: "🔥 New Threat", labelColor: "#FF7B54",
        heading: "The Work These Students Did —<br>AI Now Does It All <em style='color:#FF7B54'>For Free</em>",
        border: "rgba(255,100,60,0.25)",
        content: `
          <div style="padding:1rem 1.3rem;background:rgba(255,80,40,0.08);border:1px solid rgba(255,80,40,0.3);margin-bottom:1.5rem;">
            <span style="font-size:0.88rem;font-weight:700;color:#FF7B54;">⚠ NITI Aayog Report 2025:</span>
            <span class="co-body-sm" style="margin-left:0.5rem;">By 2031, <strong style="color:#fff">2.7 million jobs eliminated</strong> — mostly low-skill white collar</span>
          </div>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:0.8rem;">AI Will Replace 🤖</div>
              <p class="co-body-sm">✗ Data entry</p>
              <p class="co-body-sm">✗ Basic accounting</p>
              <p class="co-body-sm">✗ Research assistance</p>
              <p class="co-body-sm">✗ Content writing</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:0.8rem;">AI Cannot Replace 🧠</div>
              <p class="co-body-sm">✓ Critical thinkers</p>
              <p class="co-body-sm">✓ Problem solvers</p>
              <p class="co-body-sm">✓ Decision makers</p>
              <p class="co-body-sm">✓ Creative strategists</p>
            </div>
          </div>
          <div class="co-highlight"><p>Academic college students are currently in the <strong style="color:#ff8080">first column</strong>. GITA moves them to the <strong style="color:#C9A84C">second column</strong>.</p></div>`
      },
      {
        label: "📋 Biggest Segment", labelColor: "#4A90E2",
        heading: "Even Govt Job Preparation<br>Requires Thinking Now",
        border: "rgba(74,144,226,0.2)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.85rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">UPSC 2024</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">10.5L</div>
              <div style="font-size:0.88rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;margin:0.3rem 0;">→ 1,016 selected</div>
            </div>
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.85rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">SSC CGL 2024</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">33L</div>
              <div style="font-size:0.88rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;margin:0.3rem 0;">→ 17,727 posts</div>
            </div>
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.85rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">State PSC</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">Crores</div>
              <div style="font-size:0.88rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;margin:0.3rem 0;">→ Thousands of seats</div>
            </div>
          </div>
          <div class="co-quote"><p>"UPSC toppers don't rote-learn — they understand. That's the exact difference GITA builds."</p></div>
          <div style="display:flex;gap:0.7rem;flex-wrap:wrap;margin-top:1rem;">
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.92rem;color:#4A90E2;">✦ Analytical Thinking — directly tested in UPSC</div>
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.92rem;color:#4A90E2;">✦ Decision Quality — case studies</div>
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.92rem;color:#4A90E2;">✦ Argument Structuring — essay & interview</div>
          </div>`
      },
      {
        label: "⚡ GITA Transformation Vision", labelColor: "#C9A84C",
        heading: '"India Needs Not 39,000 Colleges —<br>India Needs 39,000 <em style=\'color:#C9A84C\'>Thinking Institutions</em>.<br>GITA Does This Conversion."',
        border: "rgba(201,168,76,0.35)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Stanford and MIT are not world-class because they have money. They are world-class because their <strong style="color:#fff">thinking culture</strong> is world-class. India has infrastructure, faculty, students — <strong style="color:#ff8080">just no thinking culture</strong>. GITA fills that gap.</p>
          <div style="margin-bottom:1.5rem;">
            <div class="co-tag" style="color:#C9A84C;">GITA's Necessity — Three Irrefutable Reasons</div>
            <div style="display:flex;flex-direction:column;gap:0.8rem;">
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">1</div>
                <span><strong style="color:#fff">NEP 2020 mandated outcome-based education</strong> — but nobody knows how to measure thinking outcomes. <strong style="color:#C9A84C">GITA does.</strong></span>
              </div>
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">2</div>
                <span><strong style="color:#fff">AI has eliminated low-skill jobs</strong> — but no college is preparing students for the AI era. <strong style="color:#C9A84C">GITA does.</strong></span>
              </div>
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">3</div>
                <span><strong style="color:#fff">India lags in global rankings</strong> — but no institution starts from thinking culture. <strong style="color:#C9A84C">GITA starts there.</strong></span>
              </div>
            </div>
          </div>
          <div class="co-quote"><p>"GITA is not optional — GITA is the <strong style='color:#C9A84C'>missing piece</strong> that finally completes India's education."</p></div>`
      },
      {
        label: "🎯 Success Path", labelColor: "#50C878",
        heading: "A Student's GITA Journey —<br>From Semester 1 to Placement",
        border: "rgba(80,200,120,0.15)",
        content: `
          <div style="display:flex;flex-direction:column;">
            <div class="co-timeline-step"><div class="co-timeline-dot">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 1</div><div class="co-timeline-text">Thinking Audit → weak areas identified</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 2</div><div class="co-timeline-text">TFP — focused on analytical module</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">3</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 3–4</div><div class="co-timeline-text">Problem-solving + Decision Quality workshops</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">4</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 5</div><div class="co-timeline-text">Communication Thinking — expressing thoughts clearly</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">✓</div>
              <div><div class="co-timeline-label" style="color:#50C878;">Semester 6 — Placement</div><div class="co-timeline-text">TPO Standard → Thinking quality shows in interview → <strong style="color:#50C878">Selected ✓</strong></div></div>
            </div>
          </div>
          <div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);">
            <p class="co-body-sm" style="color:#4A90E2;"><strong>Govt Exam Route too:</strong> Same thinking journey → better answer writing → better interview → higher selection probability</p>
          </div>`
      },
      {
        label: "💡 GITA Solution", labelColor: "#C9A84C",
        heading: "Three Programs for Academic Colleges",
        border: "rgba(201,168,76,0.25)",
        content: `
          <p class="co-body-sm" style="margin-bottom:1.5rem;font-style:italic;">These are not courses — this is cognitive transformation</p>
          <div class="co-three-col">
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);border-top:3px solid #C9A84C;">
              <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.7rem;">Program A</div>
              <div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">TPO Standard</div>
              <div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">Increases placement %</div>
              <p class="co-body-sm">Final year students + TPO Head</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(74,144,226,0.2);border-top:3px solid #4A90E2;">
              <div style="font-size:0.82rem;font-weight:700;color:#4A90E2;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.7rem;">Program B</div>
              <div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">Thinking Foundation</div>
              <div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">Builds thinking from Year 1</div>
              <p class="co-body-sm">First year + Academic Dean</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,107,157,0.2);border-top:3px solid #FF6B9D;">
              <div style="font-size:0.82rem;font-weight:700;color:#FF6B9D;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.7rem;">Program C</div>
              <div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">Faculty Development</div>
              <div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">Teacher thinks → Student learns</div>
              <p class="co-body-sm">Principal + IQAC Head</p>
            </div>
          </div>`
      },
      {
        label: "Program A · TPO Standard", labelColor: "#C9A84C",
        heading: "TPO Standard — Placement Cell's<br>Most Powerful Tool",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;">
            <p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> Companies arrive, students fail. TPO frustrated. Root cause: technically prepared, thinking weak.</p>
          </div>
          <div style="margin-bottom:1.5rem;">
            <div style="font-size:0.85rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.8rem;">What It Does:</div>
            <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Pre-placement Thinking Audit → identify weak areas</span></div>
            <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>8-week thinking improvement program</span></div>
            <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Mock interviews with thinking quality feedback</span></div>
            <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>GD thinking framework + written test patterns</span></div>
          </div>
          <div class="co-two-col">
            <div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.85rem;color:#C9A84C;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.8rem;">College Gets:</div>
              <p class="co-body-sm">✦ Measurable placement % improvement</p>
              <p class="co-body-sm">✦ NAAC outcome documentation</p>
              <p class="co-body-sm">✦ "Thinking Certified" batch tag</p>
            </div>
            <div style="padding:1.2rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.15);">
              <div style="font-size:0.85rem;color:#50C878;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.8rem;">Student Gets:</div>
              <p class="co-body-sm">✦ Personal Thinking Audit report</p>
              <p class="co-body-sm">✦ Improvement roadmap</p>
              <p class="co-body-sm">✦ GITA Thinking Readiness Certificate</p>
            </div>
          </div>`
      },
      {
        label: "Program B · Thinking Foundation Program", labelColor: "#4A90E2",
        heading: "TFP — Build Thinking From Year 1,<br>Stop Crying in Year 3",
        border: "rgba(74,144,226,0.2)",
        content: `
          <div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;">
            <p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> Final year students regret — "What did I do for 4 years?" TFP prevents this regret in Year 1.</p>
          </div>
          <div class="co-tag" style="color:#4A90E2;">5 Modules:</div>
          <div class="co-module-row"><div class="co-module-num">1</div><div><span class="co-module-text">How Do I Think?</span> <span class="co-module-sub">— Self-awareness</span></div></div>
          <div class="co-module-row"><div class="co-module-num">2</div><div><span class="co-module-text">How to See a Problem</span> <span class="co-module-sub">— Framing skills</span></div></div>
          <div class="co-module-row"><div class="co-module-num">3</div><div><span class="co-module-text">How to Process Information</span> <span class="co-module-sub">— Analytical thinking</span></div></div>
          <div class="co-module-row"><div class="co-module-num">4</div><div><span class="co-module-text">How to Make Decisions</span> <span class="co-module-sub">— Decision quality</span></div></div>
          <div class="co-module-row"><div class="co-module-num">5</div><div><span class="co-module-text">How to Express Thinking</span> <span class="co-module-sub">— Communication thinking</span></div></div>
          <div style="margin-top:1.2rem;padding:0.9rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);">
            <p class="co-body-sm" style="color:#4A90E2;">📅 Weekly 1.5-hour sessions — doesn't replace any subject, it's an add-on. Customized examples for BA, BSc, BCom.</p>
          </div>`
      },
      {
        label: "Program C · Faculty Development", labelColor: "#FF6B9D",
        heading: "If the Teacher Doesn't Think —<br>What Will the Student Learn?",
        border: "rgba(255,107,157,0.2)",
        content: `
          <div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;">
            <p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> Most Indian college faculty trained in rote-teaching. NEP 2020 demands outcome-based education. <strong style="color:#fff">Faculty is not prepared.</strong></p>
          </div>
          <div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>Thinking Audit for Faculty — know your cognitive profile</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>Teaching thinking — teach reasoning, not facts</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>NAAC outcome documentation support</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>GITA Faculty Certification — professional credential</span></div>
          <div class="co-two-col" style="margin-top:1.2rem;">
            <div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.85rem;color:#C9A84C;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.8rem;">College Gets:</div>
              <p class="co-body-sm">✦ Better teaching quality</p>
              <p class="co-body-sm">✦ NAAC documentation</p>
              <p class="co-body-sm">✦ Better faculty retention</p>
            </div>
            <div style="padding:1.2rem;background:rgba(255,107,157,0.04);border:1px solid rgba(255,107,157,0.15);">
              <div style="font-size:0.85rem;color:#FF6B9D;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.8rem;">Faculty Gets:</div>
              <p class="co-body-sm">✦ Professional upgrade</p>
              <p class="co-body-sm">✦ GITA Certification</p>
              <p class="co-body-sm">✦ Better classroom impact</p>
            </div>
          </div>`
      },
      {
        label: "📑 Compliance", labelColor: "#C9A84C",
        heading: "GITA and NAAC —<br>Same Direction, Same Goal",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);">
              <div style="font-size:0.85rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 1.3</div>
              <div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Value Added Programs</div>
              <p class="co-body-sm">GITA TFP directly qualifies</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);">
              <div style="font-size:0.85rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 2.6</div>
              <div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Student Outcomes</div>
              <p class="co-body-sm">Documented thinking improvement</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);">
              <div style="font-size:0.85rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 3.4</div>
              <div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Faculty Development</div>
              <p class="co-body-sm">GITA Faculty Program qualifies</p>
            </div>
          </div>
          <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);margin-bottom:1rem;">
            <p class="co-body-sm" style="color:#6A9FD0;"><strong>NEP 2020</strong> explicitly mandates critical thinking, analytical ability, creativity — <strong>GITA delivers all three, documented.</strong></p>
          </div>
          <div class="co-highlight" style="text-align:center;"><p style="font-style:italic;">"This makes GITA not a charity — but a <strong style='color:#C9A84C'>necessity</strong>."</p></div>`
      },
      {
        label: "⚡ How It Works", labelColor: "#50C878",
        heading: "College Signs Today —<br>Program Starts in 30 Days",
        border: "rgba(80,200,120,0.15)",
        content: `
          <div style="display:flex;flex-direction:column;">
            <div class="co-timeline-step"><div class="co-timeline-dot">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Week 1–2</div><div class="co-timeline-text">MOU signing + needs assessment</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Week 3–4</div><div class="co-timeline-text">Faculty orientation + GITA trainer onboarding</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">3</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 2</div><div class="co-timeline-text">Student batch Thinking Audit → baseline established</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">4</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 3–4</div><div class="co-timeline-text">Program delivery begins</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot">5</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 5–6</div><div class="co-timeline-text">Mid-assessment + adjustment</div></div></div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">✓</div>
              <div><div class="co-timeline-label" style="color:#50C878;">Semester End</div><div class="co-timeline-text">Outcome report + NAAC docs ready → Scale to more batches</div></div>
            </div>
          </div>`
      },
      // PARENTS SECTION DIVIDER
      ...PARENTS_EN,
      {
        label: "🤝 Partner With Us", labelColor: "#C9A84C",
        heading: "Investment Low — Impact High",
        border: "rgba(201,168,76,0.3)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div class="co-price-card"><div class="co-price-label">Per Student</div><div class="co-price-num">₹500–₹1,500</div><div class="co-price-sub">per student / semester</div></div>
            <div class="co-price-card"><div class="co-price-label">Annual Partnership</div><div class="co-price-num">₹2L–₹10L</div><div class="co-price-sub">per year</div></div>
            <div class="co-price-card"><div class="co-price-label">Faculty Program</div><div class="co-price-num">₹50K–₹2L</div><div class="co-price-sub">by faculty count</div></div>
          </div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Semester-wise payment — not lump sum</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>500+ students = 30% discount</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Documented outcomes included</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>NAAC documentation ready-made</span></div>
          <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.8rem;">
            <button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Discuss Partnership →</button>
            <button onclick="closeCollegeOverlay()" style="width:100%;background:transparent;border:1px solid rgba(201,168,76,0.3);color:#D4DFF0;padding:1rem;font-size:0.95rem;cursor:pointer;font-family:inherit;">Download Program Brochure →</button>
          </div>`
      }
    ],
    parentCards: [
      {
        label: "👨‍👩‍👧 For Parents · Reality Check", labelColor: "#C9A84C",
        heading: "You Bargain 5 Rupees on Vegetables —<br>But the Lakhs Lost in Your Child's Future? <em style='color:#C9A84C'>Invisible.</em>",
        border: "rgba(201,168,76,0.35)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Small thinking makes big losses invisible. Every parent wants the best for their child — but most are measuring success with 30-year-old yardsticks in a world that changed completely.</p>
          <div class="co-highlight" style="text-align:center;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"Is your child getting an <strong style='color:#C9A84C'>education</strong> — or just learning to <strong style='color:#ff8080'>pass exams</strong>?"</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.8rem;">
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">⚖️</div>
              <div style="font-size:0.88rem;color:#C9A84C;font-weight:600;">Ethical</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">🧠</div>
              <div style="font-size:0.88rem;color:#C9A84C;font-weight:600;">Discerning</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">❤️</div>
              <div style="font-size:0.88rem;color:#C9A84C;font-weight:600;">Sensitive</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">🦁</div>
              <div style="font-size:0.88rem;color:#C9A84C;font-weight:600;">Courageous</div>
            </div>
          </div>
          <p class="co-body-sm" style="margin-top:1rem;text-align:center;color:#8A9BB8;">Real education builds these — a degree alone cannot.</p>`
      },
      {
        label: "😔 Hard Truth", labelColor: "#ff8080",
        heading: "PhD. BTech. MBA.<br>Still Standing in the <em style='color:#ff8080'>Peon Queue.</em>",
        border: "rgba(255,80,80,0.25)",
        content: `
          <div style="padding:1.2rem 1.5rem;background:rgba(255,80,80,0.06);border-left:4px solid #ff8080;margin-bottom:1.5rem;">
            <p class="co-body">In India, PhD and BTech holders have applied for peon positions in government offices. This is not a rare story — it has happened in thousands. <strong style="color:#fff">The problem is not the degree. The problem is that the degree never taught thinking.</strong></p>
          </div>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">What degrees gave</div>
              <p class="co-body-sm">✓ Certificate on wall</p>
              <p class="co-body-sm">✓ Knowledge of subject</p>
              <p class="co-body-sm">✓ Exam passing ability</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What careers demand</div>
              <p class="co-body-sm">✦ Problem-solving</p>
              <p class="co-body-sm">✦ Decision-making</p>
              <p class="co-body-sm">✦ Thinking under uncertainty</p>
            </div>
          </div>
          <div class="co-quote"><p>"Marks build careers? <strong style='color:#C9A84C'>Thinking builds careers.</strong> Marks just open the door."</p></div>`
      },
      {
        label: "⚠ Paradox", labelColor: "#7B6CF6",
        heading: "Blame Fate. Blame the System.<br><em style='color:#7B6CF6'>Nobody Asked the School.</em>",
        border: "rgba(123,108,246,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Lakhs spent. Years passed. Result: unemployment. Yet no one questions the school or college.</p>
          <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.5rem;">
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">Blame fate</span>
            </div>
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">Blame the government</span>
            </div>
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">Blame the system</span>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#fff;line-height:1.8;font-style:italic;">"Because questioning was never taught to them."</p>
          </div>`
      },
      {
        label: "🤖 AI Reality", labelColor: "#FF7B54",
        heading: "When AI Can Pass the Exam —<br>What Are Lakhs in Fees <em style='color:#FF7B54'>Actually Buying?</em>",
        border: "rgba(255,123,84,0.2)",
        content: `
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI can do this 🤖</div>
              <p class="co-body-sm">✗ Give facts & answers</p>
              <p class="co-body-sm">✗ Write assignments</p>
              <p class="co-body-sm">✗ Exam preparation</p>
              <p class="co-body-sm">✗ Give information</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI cannot do this 🧠</div>
              <p class="co-body-sm">✓ Think</p>
              <p class="co-body-sm">✓ Judge situations</p>
              <p class="co-body-sm">✓ Make life decisions</p>
              <p class="co-body-sm">✓ Give wisdom</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">The future belongs to those who can think</strong> — not those who can remember information.</p></div>`
      },
      {
        label: "🪞 Parent's Own Audit", labelColor: "#C9A84C",
        heading: "What You Want in Your Child —<br><em style='color:#C9A84C'>Do You Have It Yourself?</em>",
        border: "rgba(201,168,76,0.3)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">GITA doesn't upgrade just the child — it upgrades the entire family's thinking. Start with these honest questions:</p>
          <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">1. Is your career advice based on 2025's reality — or 1995's?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">2. Do you listen to your child's ideas — or only look at marks?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">3. Do you yourself accept failure — or hide it?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">4. Do you encourage questioning — or say "just study"?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">5. Do you yourself keep learning new things?</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA upgrades not just the child — the entire family's thinking.</strong></p></div>`
      },
      {
        label: "🎯 GITA's Method", labelColor: "#50C878",
        heading: "We Don't Teach Exams —<br>We Prepare for <em style='color:#50C878'>Every Test of Life.</em>",
        border: "rgba(80,200,120,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Academic exams are just one test. Life has hundreds more — career choices, relationships, financial decisions, uncertainty. GITA prepares for all of them.</p>
          <div style="display:flex;flex-direction:column;gap:0;">
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Thinking Audit</div><div class="co-timeline-text">Child and parent both — current thinking level mapped</div></div></div>
            <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);margin-left:17px;"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Gap Identified</div><div class="co-timeline-text">Actual vs expected thinking level — clearly visible</div></div></div>
            <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);margin-left:17px;"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">3</div><div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div><div class="co-timeline-text">Measurable improvement — documented, trackable</div></div></div>
          </div>
          <div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
            <p class="co-body-sm" style="color:#50C878;">📊 Parents get a progress report — not just a certificate</p>
          </div>`
      },
      {
        label: "🌍 Bigger Picture", labelColor: "#4A90E2",
        heading: "One Thinking Child —<br><em style='color:#4A90E2'>One Better Nation.</em>",
        border: "rgba(74,144,226,0.2)",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.8rem;">
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.04);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">An educated person can change their own life.</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.06);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">A <strong style="color:#fff">thinking</strong> person can change society.</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.08);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">And when society changes — <strong style="color:#fff">the nation changes.</strong></p>
            </div>
          </div>
          <div class="co-quote"><p>"Today, ask yourself one honest question — <strong style='color:#C9A84C'>Is your child being prepared for the exam, or for life?</strong>"</p></div>
          <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.8rem;">
            <button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Connect with GITA →</button>
          </div>`
      }
    ]

  },
  hi: {
    heroTag: "",
    heroL1: "भारत में <em style='color:#C9A84C'>39,000 colleges</em> हैं।",
    heroL2: "Stanford जैसी सोच किसी में नहीं।",
    heroL3: "<em style='color:#C9A84C'>GITA यह बदलने आया है।</em>",
    heroSub: "यह कोई program नहीं है — यह भारत की शिक्षा का <strong style='color:#D4DFF0'>systematic cognitive transformation</strong> है। Principal से student तक — सोच बदलेगी तभी India बदलेगा।",
    cards: [
      {
        label: "🌍 वैश्विक वास्तविकता — Leadership के लिए", labelColor: "#C9A84C",
        heading: "भारत का Global Education Vacuum —<br><em style='color:#C9A84C'>जो कोई देखना नहीं चाहता</em>",
        border: "rgba(201,168,76,0.3)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">3</div>
              <div class="co-stat-label">भारतीय कॉलेज<br>QS Top 200 में</div>
              <div class="co-stat-sub">99%+ का global footprint शून्य</div>
            </div>
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">&lt;10%</div>
              <div class="co-stat-label">Research Impact<br>MIT output की तुलना में</div>
              <div class="co-stat-sub">भारत के सभी colleges मिलकर</div>
            </div>
            <div style="text-align:center;padding:1.6rem 1rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">0</div>
              <div class="co-stat-label">भारतीय कॉलेज<br>Global Top 50 में</div>
              <div class="co-stat-sub">QS Rankings 2025</div>
            </div>
          </div>
          <div style="margin-bottom:1.6rem;">
            <div class="co-tag" style="color:#C9A84C;">Thinking Culture का Gap — Infrastructure का नहीं</div>
            <div class="co-two-col">
              <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
                <div style="font-size:0.9rem;font-weight:700;color:#50C878;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:1rem;">MIT / Stanford / Harvard</div>
                <div class="co-body-sm">✓ Professor पहले <strong style="color:#fff">सोचना सिखाता है</strong> — फिर subject</div><br>
                <div class="co-body-sm">✓ Culture: <strong style="color:#fff">"Fail fast, think deep"</strong></div><br>
                <div class="co-body-sm">✓ Vision: <strong style="color:#fff">दुनिया की बड़ी problems solve करो</strong></div><br>
                <div class="co-body-sm">✓ Faculty का global research network</div>
              </div>
              <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
                <div style="font-size:0.9rem;font-weight:700;color:#ff8080;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:1rem;">भारत के 39,000+ Colleges</div>
                <div class="co-body-sm">✗ Subject पहले — <strong style="color:#fff">सोचना कभी नहीं</strong></div><br>
                <div class="co-body-sm">✗ Culture: <strong style="color:#fff">"Marks लाओ, rank बनाओ"</strong></div><br>
                <div class="co-body-sm">✗ Vision: <strong style="color:#fff">NAAC A+ मिल जाए, बस</strong></div><br>
                <div class="co-body-sm">✗ Faculty isolated — कोई global connect नहीं</div>
              </div>
            </div>
          </div>
          <div class="co-quote"><p>"जो Principal सिर्फ NAAC A+ के लिए सोचता है — वो Stanford level institution कभी नहीं बना सकता। NAAC A+ एक <strong style='color:#C9A84C'>compliance mindset</strong> है। Global ranking एक <strong style='color:#C9A84C'>vision mindset</strong> है।"</p></div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA पहले leadership की thinking quality audit करता है</strong> — क्योंकि institution वैसा ही बनता है जैसा उसका leader सोचता है।</p></div>`
      },
      {
        label: "⚠ वास्तविकता जांच", labelColor: "#ff8080",
        heading: "हर साल 3.5 करोड़ Graduates —<br>6 में से 4 के पास कोई Future नहीं",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div class="co-stat-num" style="color:#C9A84C;">38%</div>
              <div class="co-stat-label">Employability Rate</div>
              <div class="co-stat-sub">India Skills Report 2025</div>
            </div>
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">0.1%</div>
              <div class="co-stat-label">UPSC Success Rate</div>
              <div class="co-stat-sub">10 lakh+ applicants, 1,000 seats</div>
            </div>
            <div style="text-align:center;padding:1.5rem 1rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div class="co-stat-num" style="color:#ff8080;">15</div>
              <div class="co-stat-label">Prime Years बर्बाद</div>
              <div class="co-stat-sub">औसत govt exam तैयारी वर्ष</div>
            </div>
          </div>
          <p class="co-body">भारत में 39,000+ colleges और हर साल 3.5 crore students। फिर भी employability rate सिर्फ 38% — यानी हर classroom के 30 में से <strong style="color:#ff8080;">19 students का future uncertain</strong>। 70% का एकमात्र plan: सरकारी नौकरी। लेकिन UPSC seats: 1,000, applicants: 10 lakh+।</p>`
      },
      {
        label: "🔍 मूल कारण", labelColor: "#7B6CF6",
        heading: "Problem degree नहीं है —<br>degree ने सोचना नहीं सिखाया",
        border: "rgba(123,108,246,0.2)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.7rem;">Critical Thinking ABSENT</div>
              <p class="co-body-sm">हर बात मान लेते हैं। सवाल नहीं करते।</p>
            </div>
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.7rem;">Problem-Solving ABSENT</div>
              <p class="co-body-sm">नई situation में freeze हो जाते हैं।</p>
            </div>
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);border-top:3px solid #ff6060;">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.7rem;">Communication Thinking ABSENT</div>
              <p class="co-body-sm">सोच है — express नहीं कर सकते।</p>
            </div>
          </div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>B.A. wala history याद कर सकता है — patterns <strong style="color:#fff">analyze नहीं</strong> कर सकता</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>B.Sc wala formulas जानता है — scientific reasoning <strong style="color:#fff">apply नहीं</strong> कर सकता</span></div>
          <div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>B.Com wala accounts जानता है — financial decisions <strong style="color:#fff">नहीं ले सकता</strong></span></div>
          <div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);">
            <p class="co-body-sm" style="color:#A0A0F0;font-style:italic;">AI आने के बाद यह gap और बड़ा हो गया — AI facts तो दे देगा, thinking नहीं।</p>
          </div>`
      },
      {
        label: "🔥 नया खतरा", labelColor: "#FF7B54",
        heading: "जो काम ये students करते थे —<br>AI अब वो सब <em style='color:#FF7B54'>free में</em> करता है",
        border: "rgba(255,100,60,0.25)",
        content: `
          <div style="padding:1rem 1.3rem;background:rgba(255,80,40,0.08);border:1px solid rgba(255,80,40,0.3);margin-bottom:1.5rem;">
            <span style="font-size:0.9rem;font-weight:700;color:#FF7B54;">⚠ NITI Aayog Report 2025:</span>
            <span class="co-body-sm" style="margin-left:0.5rem;">2031 तक <strong style="color:#fff">2.7 million jobs खत्म</strong> — सबसे ज़्यादा low-skill white collar</span>
          </div>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI Replace करेगा 🤖</div>
              <p class="co-body-sm">✗ Data entry</p><p class="co-body-sm">✗ Basic accounting</p>
              <p class="co-body-sm">✗ Research assistance</p><p class="co-body-sm">✗ Content writing</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI नहीं Replace करेगा 🧠</div>
              <p class="co-body-sm">✓ Critical thinkers</p><p class="co-body-sm">✓ Problem solvers</p>
              <p class="co-body-sm">✓ Decision makers</p><p class="co-body-sm">✓ Creative strategists</p>
            </div>
          </div>
          <div class="co-highlight"><p>Academic college student अभी <strong style="color:#ff8080">पहली column में है</strong>। GITA <strong style="color:#C9A84C">दूसरी column में ले जाता है।</strong></p></div>`
      },
      {
        label: "📋 सबसे बड़ा Segment", labelColor: "#4A90E2",
        heading: "सरकारी नौकरी की तैयारी भी<br>अब thinking के बिना नहीं होती",
        border: "rgba(74,144,226,0.2)",
        content: `
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.9rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">UPSC 2024</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">10.5L</div>
              <div style="font-size:0.9rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;">→ 1,016 selected</div>
            </div>
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.9rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">SSC CGL 2024</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">33L</div>
              <div style="font-size:0.9rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;">→ 17,727 posts</div>
            </div>
            <div style="padding:1.2rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.15);text-align:center;">
              <div style="font-size:0.9rem;color:#ff8080;font-weight:700;margin-bottom:0.5rem;">State PSC</div>
              <div class="co-stat-num" style="font-size:2.2rem;color:#C9A84C;">करोड़ों</div>
              <div style="font-size:0.9rem;color:#8A9BB8;margin:0.3rem 0;">applicants</div>
              <div style="font-size:1rem;color:#ff8080;">→ हज़ारों seats</div>
            </div>
          </div>
          <div class="co-quote"><p>"UPSC toppers रटते नहीं — समझते हैं। यही difference है जो GITA बनाता है।"</p></div>
          <div style="display:flex;gap:0.7rem;flex-wrap:wrap;margin-top:1rem;">
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.95rem;color:#4A90E2;">✦ Analytical Thinking — UPSC में directly test होता है</div>
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.95rem;color:#4A90E2;">✦ Decision Quality — Case study में काम आता है</div>
            <div style="padding:0.6rem 1rem;background:rgba(74,144,226,0.08);border:1px solid rgba(74,144,226,0.2);font-size:0.95rem;color:#4A90E2;">✦ Argument Structuring — Essay और Interview में जीतता है</div>
          </div>`
      },
      {
        label: "⚡ GITA Transformation Vision", labelColor: "#C9A84C",
        heading: '"भारत को 39,000 colleges नहीं चाहिए —<br>भारत को 39,000 <em style=\'color:#C9A84C\'>thinking institutions</em> चाहिए।<br>GITA यह conversion करता है।"',
        border: "rgba(201,168,76,0.35)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Stanford और MIT इसलिए world-class नहीं हैं क्योंकि उनके पास पैसा है। वो इसलिए world-class हैं क्योंकि उनका <strong style="color:#fff">thinking culture</strong> world-class है। भारत के पास infrastructure है, faculty है, students हैं — <strong style="color:#ff8080">सिर्फ thinking culture नहीं है।</strong> GITA वही gap भरता है।</p>
          <div style="margin-bottom:1.5rem;">
            <div class="co-tag" style="color:#C9A84C;">GITA की अनिवार्यता — तीन अकाट्य कारण</div>
            <div style="display:flex;flex-direction:column;gap:0.8rem;">
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">1</div>
                <span><strong style="color:#fff">NEP 2020 ने outcome-based education mandate किया</strong> — लेकिन कोई नहीं जानता thinking outcomes कैसे measure करें। <strong style="color:#C9A84C">GITA जानता है।</strong></span>
              </div>
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">2</div>
                <span><strong style="color:#fff">AI ने low-skill jobs खत्म कर दिए</strong> — लेकिन कोई college AI-era के लिए prepare नहीं कर रहा। <strong style="color:#C9A84C">GITA करता है।</strong></span>
              </div>
              <div class="co-checklist-item" style="border-left:3px solid #C9A84C;padding:1rem 1.2rem;">
                <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:rgba(201,168,76,0.25);font-weight:700;line-height:1;flex-shrink:0;width:36px;">3</div>
                <span><strong style="color:#fff">Global rankings में भारत पिछड़ रहा है</strong> — लेकिन कोई thinking culture से शुरू नहीं करता। <strong style="color:#C9A84C">GITA वहीं से शुरू करता है।</strong></span>
              </div>
            </div>
          </div>
          <div class="co-quote"><p>"GITA optional नहीं है — GITA वो <strong style='color:#C9A84C'>missing piece</strong> है जो भारत की education को finally complete करता है।"</p></div>`
      },
      { label:"🎯 Success Path", labelColor:"#50C878", heading:"एक student का GITA Journey —<br>Semester 1 से Placement तक", border:"rgba(80,200,120,0.15)", content:`<div style="display:flex;flex-direction:column;"><div class="co-timeline-step"><div class="co-timeline-dot">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 1</div><div class="co-timeline-text">Thinking Audit → weak areas identify होते हैं</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 2</div><div class="co-timeline-text">TFP — Analytical module पर focus</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">3</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 3–4</div><div class="co-timeline-text">Problem-solving + Decision Quality workshops</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">4</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Semester 5</div><div class="co-timeline-text">Communication Thinking — सोच को express करना</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">✓</div><div><div class="co-timeline-label" style="color:#50C878;">Semester 6 — Placement</div><div class="co-timeline-text">TPO Standard → Interview में thinking quality दिखती है → <strong style="color:#50C878">Selected ✓</strong></div></div></div></div><div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);"><p class="co-body-sm" style="color:#4A90E2;"><strong>Govt Exam route पर भी:</strong> यही journey → better answer writing → better interview → higher selection</p></div>` },
      { label:"💡 GITA Solution", labelColor:"#C9A84C", heading:"Academic Colleges के लिए तीन Programs", border:"rgba(201,168,76,0.25)", content:`<p class="co-body-sm" style="margin-bottom:1.5rem;font-style:italic;">यह courses नहीं हैं — यह cognitive transformation है</p><div class="co-three-col"><div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);border-top:3px solid #C9A84C;"><div style="font-size:0.85rem;font-weight:700;color:#C9A84C;text-transform:uppercase;margin-bottom:0.7rem;">Program A</div><div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">TPO Standard</div><div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">Placement % बढ़ाता है</div><p class="co-body-sm">Final year + TPO Head</p></div><div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(74,144,226,0.2);border-top:3px solid #4A90E2;"><div style="font-size:0.85rem;font-weight:700;color:#4A90E2;text-transform:uppercase;margin-bottom:0.7rem;">Program B</div><div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">Thinking Foundation</div><div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">पहले साल से thinking build</div><p class="co-body-sm">First year + Academic Dean</p></div><div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,107,157,0.2);border-top:3px solid #FF6B9D;"><div style="font-size:0.85rem;font-weight:700;color:#FF6B9D;text-transform:uppercase;margin-bottom:0.7rem;">Program C</div><div style="font-size:1.15rem;color:#fff;font-weight:500;margin-bottom:0.5rem;">Faculty Development</div><div style="font-size:0.95rem;color:#50C878;margin-bottom:0.8rem;">Teacher सोचेगा तभी student सीखेगा</div><p class="co-body-sm">Principal + IQAC Head</p></div></div>` },
      { label:"Program A · TPO Standard", labelColor:"#C9A84C", heading:"TPO Standard — Placement Cell का<br>सबसे Powerful Tool", border:"rgba(201,168,76,0.18)", content:`<div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;"><p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> Companies आती हैं, students fail करते हैं। TPO frustrated होता है। Root cause: technically prepared हैं, thinking में weak हैं।</p></div><div style="margin-bottom:1.5rem;"><div style="font-size:0.88rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.8rem;">यह क्या करता है:</div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Pre-placement Thinking Audit → weak areas identify</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>8-week thinking improvement program</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Mock interviews with thinking quality feedback</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>GD thinking framework + written test patterns</span></div></div><div class="co-two-col"><div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.88rem;color:#C9A84C;font-weight:700;text-transform:uppercase;margin-bottom:0.8rem;">College को मिलता है:</div><p class="co-body-sm">✦ Placement % में measurable improvement</p><p class="co-body-sm">✦ NAAC outcome documentation</p><p class="co-body-sm">✦ "Thinking Certified" batch tag</p></div><div style="padding:1.2rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.15);"><div style="font-size:0.88rem;color:#50C878;font-weight:700;text-transform:uppercase;margin-bottom:0.8rem;">Student को मिलता है:</div><p class="co-body-sm">✦ Personal Thinking Audit report</p><p class="co-body-sm">✦ Improvement roadmap</p><p class="co-body-sm">✦ GITA Thinking Readiness Certificate</p></div></div>` },
      { label:"Program B · Thinking Foundation Program", labelColor:"#4A90E2", heading:"TFP — पहले साल से thinking build करो,<br>तीसरे साल रोना बंद", border:"rgba(74,144,226,0.2)", content:`<div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;"><p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> Final year में सब पछताते हैं — "4 साल क्या किया?" TFP पहले साल में ही यह पछतावा रोकता है।</p></div><div class="co-tag" style="color:#4A90E2;">5 Modules:</div><div class="co-module-row"><div class="co-module-num">1</div><div><span class="co-module-text">मैं कैसे सोचता हूँ?</span> <span class="co-module-sub">— Self-awareness</span></div></div><div class="co-module-row"><div class="co-module-num">2</div><div><span class="co-module-text">Problem को कैसे देखें</span> <span class="co-module-sub">— Framing skills</span></div></div><div class="co-module-row"><div class="co-module-num">3</div><div><span class="co-module-text">Information को कैसे process करें</span> <span class="co-module-sub">— Analytical thinking</span></div></div><div class="co-module-row"><div class="co-module-num">4</div><div><span class="co-module-text">Decision कैसे लें</span> <span class="co-module-sub">— Decision quality</span></div></div><div class="co-module-row"><div class="co-module-num">5</div><div><span class="co-module-text">Thinking express कैसे करें</span> <span class="co-module-sub">— Communication thinking</span></div></div><div style="margin-top:1.2rem;padding:0.9rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);"><p class="co-body-sm" style="color:#4A90E2;">📅 Weekly 1.5-hour sessions — किसी subject को replace नहीं करता, add-on है। B.A., B.Sc., B.Com — हर stream के लिए customized।</p></div>` },
      { label:"Program C · Faculty Development", labelColor:"#FF6B9D", heading:"जब Teacher नहीं सोचेगा —<br>Student क्या सीखेगा?", border:"rgba(255,107,157,0.2)", content:`<div style="padding:1rem 1.2rem;background:rgba(255,80,80,0.05);border-left:3px solid #ff8080;margin-bottom:1.5rem;"><p class="co-body-sm"><strong style="color:#D4DFF0">Problem:</strong> India में college faculty का majority rote-teaching में trained है। NEP 2020 outcome-based education demand करती है। <strong style="color:#fff">Faculty prepared नहीं है।</strong></p></div><div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>Thinking Audit for Faculty — अपना cognitive profile जानें</span></div><div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>Teaching thinking — facts नहीं, reasoning सिखाना</span></div><div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>NAAC outcome documentation support</span></div><div class="co-checklist-item"><span class="co-checklist-icon" style="color:#FF6B9D;">✦</span><span>GITA Faculty Certification — professional credential</span></div><div class="co-two-col" style="margin-top:1.2rem;"><div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.88rem;color:#C9A84C;font-weight:700;text-transform:uppercase;margin-bottom:0.8rem;">College को मिलता है:</div><p class="co-body-sm">✦ Better teaching quality</p><p class="co-body-sm">✦ NAAC documentation</p><p class="co-body-sm">✦ Faculty retention improvement</p></div><div style="padding:1.2rem;background:rgba(255,107,157,0.04);border:1px solid rgba(255,107,157,0.15);"><div style="font-size:0.88rem;color:#FF6B9D;font-weight:700;text-transform:uppercase;margin-bottom:0.8rem;">Faculty को मिलता है:</div><p class="co-body-sm">✦ Professional upgrade</p><p class="co-body-sm">✦ GITA Certification</p><p class="co-body-sm">✦ Better classroom impact</p></div></div>` },
      { label:"📑 Compliance", labelColor:"#C9A84C", heading:"GITA और NAAC —<br>एक साथ, एक direction में", border:"rgba(201,168,76,0.18)", content:`<div class="co-three-col" style="margin-bottom:1.5rem;"><div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);"><div style="font-size:0.88rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 1.3</div><div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Value Added Programs</div><p class="co-body-sm">GITA TFP directly qualifies</p></div><div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);"><div style="font-size:0.88rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 2.6</div><div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Student Outcomes</div><p class="co-body-sm">Documented thinking improvement</p></div><div style="padding:1.2rem;background:rgba(201,168,76,0.04);border:1px solid rgba(201,168,76,0.25);"><div style="font-size:0.88rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">NAAC Criterion 3.4</div><div style="font-size:1rem;color:#D4DFF0;font-weight:500;margin-bottom:0.3rem;">Faculty Development</div><p class="co-body-sm">GITA Faculty Program qualifies</p></div></div><div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);margin-bottom:1rem;"><p class="co-body-sm" style="color:#6A9FD0;"><strong>NEP 2020</strong> explicitly mandates critical thinking, analytical ability, creativity — <strong>GITA delivers all three, documented.</strong></p></div><div class="co-highlight" style="text-align:center;"><p style="font-style:italic;">"यह GITA को charity नहीं — <strong style='color:#C9A84C'>necessity</strong> बनाता है।"</p></div>` },
      { label:"⚡ Implementation", labelColor:"#50C878", heading:"College Sign करे आज —<br>30 दिन में Program चालू", border:"rgba(80,200,120,0.15)", content:`<div style="display:flex;flex-direction:column;"><div class="co-timeline-step"><div class="co-timeline-dot">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Week 1–2</div><div class="co-timeline-text">MOU signing + needs assessment</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Week 3–4</div><div class="co-timeline-text">Faculty orientation + GITA trainer onboarding</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">3</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 2</div><div class="co-timeline-text">Student batch Thinking Audit → baseline establish</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">4</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 3–4</div><div class="co-timeline-text">Program delivery begins</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot">5</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label">Month 5–6</div><div class="co-timeline-text">Mid-assessment + adjustment</div></div></div><div class="co-timeline-line"></div><div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">✓</div><div><div class="co-timeline-label" style="color:#50C878;">Semester End</div><div class="co-timeline-text">Outcome report + NAAC docs ready → Scale to more batches</div></div></div></div>` },
      // PARENTS SECTION DIVIDER
      ...PARENTS_HI,
      { label:"🤝 Partnership", labelColor:"#C9A84C", heading:"Investment कम — Impact बड़ा", border:"rgba(201,168,76,0.3)", content:`<div class="co-three-col" style="margin-bottom:1.5rem;"><div class="co-price-card"><div class="co-price-label">Per Student</div><div class="co-price-num">₹500–₹1,500</div><div class="co-price-sub">per student / semester</div></div><div class="co-price-card"><div class="co-price-label">Annual Partnership</div><div class="co-price-num">₹2L–₹10L</div><div class="co-price-sub">per year</div></div><div class="co-price-card"><div class="co-price-label">Faculty Program</div><div class="co-price-num">₹50K–₹2L</div><div class="co-price-sub">faculty count पर</div></div></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Semester-wise payment — एक साथ नहीं देना</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>500+ students = 30% discount</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>Documented outcomes included</span></div><div class="co-checklist-item"><span class="co-checklist-icon">✦</span><span>NAAC documentation ready-made</span></div><div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.8rem;"><button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Partnership के लिए बात करें →</button><button onclick="closeCollegeOverlay()" style="width:100%;background:transparent;border:1px solid rgba(201,168,76,0.3);color:#D4DFF0;padding:1rem;font-size:0.95rem;cursor:pointer;font-family:inherit;">Program Brochure Download करें →</button></div>` }
    ],
    parentCards: [
      {
        label: "👨‍👩‍👧 माता-पिता के लिए · वास्तविकता", labelColor: "#C9A84C",
        heading: "सब्ज़ी में 5 रुपये बचाने के लिए 10 दुकानें घूमते हैं —<br>बच्चे की सोच में जो लाखों का नुकसान हो रहा है, <em style='color:#C9A84C'>वो दिखता ही नहीं।</em>",
        border: "rgba(201,168,76,0.35)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">छोटी सोच, बड़े नुकसान को invisible बना देती है। हर माता-पिता अपने बच्चे का best चाहते हैं — लेकिन अधिकतर 30 साल पुराने पैमाने से success measure कर रहे हैं, एक ऐसी दुनिया में जो पूरी तरह बदल चुकी है।</p>
          <div class="co-highlight" style="text-align:center;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"क्या आपका बच्चा सच में <strong style='color:#C9A84C'>शिक्षित</strong> हो रहा है — या केवल <strong style='color:#ff8080'>परीक्षा पास</strong> करना सीख रहा है?"</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.8rem;">
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">⚖️</div>
              <div style="font-size:0.9rem;color:#C9A84C;font-weight:600;">नैतिक</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">🧠</div>
              <div style="font-size:0.9rem;color:#C9A84C;font-weight:600;">विवेकशील</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">❤️</div>
              <div style="font-size:0.9rem;color:#C9A84C;font-weight:600;">संवेदनशील</div>
            </div>
            <div style="padding:1rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">🦁</div>
              <div style="font-size:0.9rem;color:#C9A84C;font-weight:600;">साहसी</div>
            </div>
          </div>
          <p class="co-body-sm" style="margin-top:1rem;text-align:center;color:#8A9BB8;">यही असली शिक्षा है — और यही सबसे ज़्यादा missing है।</p>`
      },
      {
        label: "😔 कठोर सच्चाई", labelColor: "#ff8080",
        heading: "PhD। BTech। MBA।<br>फिर भी <em style='color:#ff8080'>चपरासी की queue में।</em>",
        border: "rgba(255,80,80,0.25)",
        content: `
          <div style="padding:1.2rem 1.5rem;background:rgba(255,80,80,0.06);border-left:4px solid #ff8080;margin-bottom:1.5rem;">
            <p class="co-body">भारत में PhD और BTech holders ने सरकारी offices में चपरासी के पदों के लिए apply किया है। यह कोई rare घटना नहीं — हज़ारों बार हो चुका है। <strong style="color:#fff">Problem degree नहीं है। Problem यह है कि degree ने सोचना नहीं सिखाया।</strong></p>
          </div>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Degree ने दिया</div>
              <p class="co-body-sm">✓ दीवार पर certificate</p>
              <p class="co-body-sm">✓ Subject की knowledge</p>
              <p class="co-body-sm">✓ Exam pass करने की ability</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Career माँगती है</div>
              <p class="co-body-sm">✦ Problem-solving</p>
              <p class="co-body-sm">✦ Decision-making</p>
              <p class="co-body-sm">✦ Uncertainty में सोचने की क्षमता</p>
            </div>
          </div>
          <div class="co-quote"><p>"Marks career बनाते हैं? <strong style='color:#C9A84C'>Thinking career बनाती है।</strong> Marks सिर्फ दरवाज़ा खोलते हैं।"</p></div>`
      },
      {
        label: "⚠ विरोधाभास", labelColor: "#7B6CF6",
        heading: "किस्मत को दोष। System को दोष।<br><em style='color:#7B6CF6'>School से सवाल किसी ने नहीं पूछा।</em>",
        border: "rgba(123,108,246,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">लाखों खर्च हुए। साल बीते। Result: बेरोज़गारी। फिर भी school या college से कोई सवाल नहीं।</p>
          <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1.5rem;">
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">किस्मत को दोष देते हैं</span>
            </div>
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">सरकार को दोष देते हैं</span>
            </div>
            <div style="padding:0.9rem 1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);display:flex;gap:1rem;align-items:center;">
              <span style="font-size:1.2rem;">😤</span><span class="co-body-sm">System को दोष देते हैं</span>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#fff;line-height:1.8;font-style:italic;">"क्योंकि सवाल पूछना उन्हें सिखाया ही नहीं गया।"</p>
          </div>`
      },
      {
        label: "🤖 AI की सच्चाई", labelColor: "#FF7B54",
        heading: "जब AI exam pass करा सकता है —<br>लाखों की fees किस बात की <em style='color:#FF7B54'>है?</em>",
        border: "rgba(255,123,84,0.2)",
        content: `
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.04);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI यह कर सकता है 🤖</div>
              <p class="co-body-sm">✗ Facts और answers देना</p>
              <p class="co-body-sm">✗ Assignments लिखना</p>
              <p class="co-body-sm">✗ Exam की तैयारी</p>
              <p class="co-body-sm">✗ Information देना</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.9rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI यह नहीं कर सकता 🧠</div>
              <p class="co-body-sm">✓ सोचना</p>
              <p class="co-body-sm">✓ Situations judge करना</p>
              <p class="co-body-sm">✓ जीवन के decisions लेना</p>
              <p class="co-body-sm">✓ Wisdom देना</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">भविष्य उसका है जो सोच सकता है</strong> — जानकारी रखने वाले का नहीं।</p></div>`
      },
      {
        label: "🪞 माता-पिता का खुद का Audit", labelColor: "#C9A84C",
        heading: "आप बच्चे में जो चाहते हैं —<br><em style='color:#C9A84C'>क्या वो खुद आप में है?</em>",
        border: "rgba(201,168,76,0.3)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">GITA सिर्फ बच्चे को नहीं — पूरे परिवार की thinking को upgrade करता है। पहले ये honest सवाल खुद से पूछें:</p>
          <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">1. क्या आपकी career advice 2025 की reality पर है — या 1995 की?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">2. क्या आप बच्चे की बात सुनते हैं — या सिर्फ marks देखते हैं?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">3. क्या आप खुद failure को accept करते हैं — या छुपाते हैं?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">4. क्या आप सवाल पूछना encourage करते हैं — या "बस पढ़ो" कहते हैं?</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm" style="color:#E8D5A0;">5. क्या आप खुद नई चीज़ें सीखते हैं?</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA सिर्फ बच्चे को नहीं — पूरे परिवार की thinking को upgrade करता है।</strong></p></div>`
      },
      {
        label: "🎯 GITA का तरीका", labelColor: "#50C878",
        heading: "हम Academic परीक्षा नहीं —<br><em style='color:#50C878'>जीवन की हर परीक्षा</em> के लिए तैयार करते हैं।",
        border: "rgba(80,200,120,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Academic exam तो एक परीक्षा है। जीवन में सैकड़ों और हैं — career choices, relationships, financial decisions, uncertainty। GITA सब के लिए तैयार करता है।</p>
          <div style="display:flex;flex-direction:column;gap:0;">
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">1</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Thinking Audit</div><div class="co-timeline-text">बच्चे और माता-पिता दोनों का — current thinking level map होती है</div></div></div>
            <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);margin-left:17px;"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">2</div><div style="padding-bottom:0.5rem;"><div class="co-timeline-label" style="color:#50C878;">Gap पहचाना जाता है</div><div class="co-timeline-text">Actual vs expected thinking level — clearly visible</div></div></div>
            <div class="co-timeline-line" style="background:rgba(80,200,120,0.2);margin-left:17px;"></div>
            <div class="co-timeline-step"><div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;">3</div><div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div><div class="co-timeline-text">Measurable improvement — documented, trackable</div></div></div>
          </div>
          <div style="margin-top:1.2rem;padding:1rem 1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
            <p class="co-body-sm" style="color:#50C878;">📊 माता-पिता को progress report मिलती है — सिर्फ certificate नहीं</p>
          </div>`
      },
      {
        label: "🌍 बड़ा सवाल", labelColor: "#4A90E2",
        heading: "एक सोचने वाला बच्चा —<br><em style='color:#4A90E2'>एक बेहतर देश।</em>",
        border: "rgba(74,144,226,0.2)",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.7rem;margin-bottom:1.8rem;">
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.04);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">एक शिक्षित व्यक्ति अपना जीवन बदल सकता है।</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.06);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">एक <strong style="color:#fff">सोचने वाला</strong> व्यक्ति समाज बदल सकता है।</p>
            </div>
            <div style="padding:1rem 1.3rem;background:rgba(74,144,226,0.08);border-left:3px solid #4A90E2;">
              <p class="co-body-sm">और जब समाज बदलता है — <strong style="color:#fff">देश बदलता है।</strong></p>
            </div>
          </div>
          <div class="co-quote"><p>"आज खुद से एक ईमानदार सवाल पूछिए — <strong style='color:#C9A84C'>क्या आपका बच्चा परीक्षा के लिए तैयार हो रहा है, या ज़िंदगी के लिए?</strong>"</p></div>
          <div style="margin-top:1.5rem;display:flex;flex-direction:column;gap:0.8rem;">
            <button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">GITA से जुड़ें →</button>
          </div>`
      }
    ]

  }
};


// ============================================================
// PARENTS SECTION DATA — Bilingual
// ============================================================
const PT = {
  en: {
    dividerLabel: "👨‍👩‍👧 For Parents",
    dividerSub: "The most important section — because thinking starts at home",
    heroQuote: "You bargain at 10 shops to save ₹5 on vegetables.",
    heroQuote2: "But the lakhs being lost in your child's thinking —",
    heroQuote3: "goes completely unnoticed.",
    heroSub: "Because small thinking makes big losses invisible.",
    cards: [
      {
        label: "📖 The Real Definition of Education",
        labelColor: "#C9A84C",
        heading: "Degree Received — Education Did Not.",
        border: "rgba(201,168,76,0.25)",
        content: `
          <div style="padding:1.2rem 1.5rem;background:rgba(255,80,80,0.05);border-left:4px solid #ff8080;margin-bottom:1.8rem;">
            <p class="co-body" style="font-style:italic;">"When a PhD holder applies for a peon's job —<br>the problem is not the degree.<br><strong style='color:#fff'>The problem is that the degree never taught thinking.</strong>"</p>
          </div>
          <p class="co-body" style="margin-bottom:1.5rem;">Real education is not about marks, degrees, or jobs. Real education is training the mind so a person can understand life's problems, identify their root cause, and find solutions.</p>
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">⚖️</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">Ethical</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">Right vs wrong</div>
            </div>
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">🧠</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">Discerning</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">Truth vs illusion</div>
            </div>
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">💪</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">Courageous</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">Act despite fear</div>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">This</strong> is real education — and this is what is missing most.</p></div>`
      },
      {
        label: "🪞 The Contradiction",
        labelColor: "#7B6CF6",
        heading: "Blame fate. Blame the system. But nobody asked the school.",
        border: "rgba(123,108,246,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Lakhs spent. Years passed. Result: unemployment. Yet no question to the school. No question to the education system. Why?</p>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);border-left:4px solid #C9A84C;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.7;font-style:italic;">"Because asking questions was never taught to them."</p>
          </div>
          <div class="co-two-col">
            <div style="padding:1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">What parents do</div>
              <p class="co-body-sm">✗ Blame fate</p>
              <p class="co-body-sm">✗ Blame the government</p>
              <p class="co-body-sm">✗ Blame the system</p>
              <p class="co-body-sm">✗ Never question the school</p>
            </div>
            <div style="padding:1.2rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What parents should do</div>
              <p class="co-body-sm">✓ Ask: what did school teach?</p>
              <p class="co-body-sm">✓ Ask: can my child think?</p>
              <p class="co-body-sm">✓ Ask: is degree = education?</p>
              <p class="co-body-sm">✓ Ask: am I thinking right too?</p>
            </div>
          </div>`
      },
      {
        label: "🤖 AI Reality",
        labelColor: "#FF7B54",
        heading: "When AI can pass exams — what is the lakhs of fees for?",
        border: "rgba(255,100,60,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Today students are using AI tools for exam prep. Many are directly using ChatGPT for assignments and exam preparation. So a serious question arises.</p>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI can do this 🤖</div>
              <p class="co-body-sm">✗ Give facts and answers</p>
              <p class="co-body-sm">✗ Write assignments</p>
              <p class="co-body-sm">✗ Prepare for exams</p>
              <p class="co-body-sm">✗ Give information</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI cannot do this 🧠</div>
              <p class="co-body-sm">✓ Think and judge</p>
              <p class="co-body-sm">✓ Make life decisions</p>
              <p class="co-body-sm">✓ Handle uncertainty</p>
              <p class="co-body-sm">✓ Give wisdom</p>
            </div>
          </div>
          <div class="co-highlight"><p>The future belongs to those who can <strong style="color:#C9A84C">think</strong> — not those who only hold information.</p></div>`
      },
      {
        label: "⚠ Wake-Up Call",
        labelColor: "#ff8080",
        heading: "One more degree — one more queue.",
        border: "rgba(255,80,80,0.2)",
        content: `
          <div style="padding:1.5rem;background:rgba(255,80,80,0.06);border:1px solid rgba(255,80,80,0.25);margin-bottom:1.5rem;">
            <p class="co-body">In India, <strong style="color:#ff8080">PhD and BTech holders are applying for peon positions</strong> in government jobs. This is not news — this is reality. And this reality is a warning for every parent who thinks: <em style="color:#fff">"if only good marks come."</em></p>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Marks don't build careers. Thinking builds careers."</p>
          </div>
          <div class="co-highlight"><p>Do you want this future for your child too — <strong style="color:#ff8080">another degree, another queue?</strong></p></div>`
      },
      {
        label: "🔍 Parent's Own Audit",
        labelColor: "#4A90E2",
        heading: "What you want in your child — is it in you first?",
        border: "rgba(74,144,226,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">Before asking your child to think — honestly answer these 5 questions yourself:</p>
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">1. </span>Is your career advice based on <strong style="color:#fff">2025's reality</strong> — or 1995's?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">2. </span>Do you <strong style="color:#fff">listen to your child</strong> — or only look at marks?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">3. </span>Do you yourself <strong style="color:#fff">accept failure</strong> — or hide from it?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">4. </span>Do you <strong style="color:#fff">encourage questions</strong> — or say "just study"?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">5. </span>Are you yourself <strong style="color:#fff">learning new things</strong> — or stopped growing?</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA doesn't just upgrade the child — it upgrades the entire family's thinking.</strong></p></div>`
      },
      {
        label: "💡 What GITA Does",
        labelColor: "#C9A84C",
        heading: "We prepare not for academic exams — but for every exam of life.",
        border: "rgba(201,168,76,0.25)",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.8rem;">
            <div class="co-timeline-step">
              <div class="co-timeline-dot">1</div>
              <div><div class="co-timeline-label">Thinking Audit</div>
              <div class="co-timeline-text">Child and parent both — know where thinking actually stands</div></div>
            </div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot">2</div>
              <div><div class="co-timeline-label">Gap Identify</div>
              <div class="co-timeline-text">Actual vs expected thinking level — clear picture</div></div>
            </div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">3</div>
              <div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div>
              <div class="co-timeline-text">Measurable, documented improvement — not just a certificate</div></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"This is not a course. This is training in thinking."</p>
          </div>`
      },
      {
        label: "🇮🇳 A Nation's Question",
        labelColor: "#C9A84C",
        heading: "One thinking child — one better nation.",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#C8D4EA;line-height:2;text-align:center;">
              An educated person can change their own life.<br>
              <strong style="color:#fff">A thinking person can change society.</strong><br>
              And when society changes —<br>
              <em style="color:#C9A84C">the nation changes.</em>
            </p>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;text-align:center;font-style:italic;">"Ask yourself honestly today —<br>Is your child preparing for exams,<br><strong style='color:#C9A84C'>or preparing for life?</strong>"</p>
          </div>
          <button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Join GITA Today →</button>`
      }
    ]
  },
  hi: {
    dividerLabel: "👨‍👩‍👧 अभिभावकों के लिए",
    dividerSub: "सबसे महत्वपूर्ण भाग — क्योंकि सोच घर से शुरू होती है",
    heroQuote: "सब्ज़ी में 5 रुपये बचाने के लिए 10 दुकानें घूमते हैं।",
    heroQuote2: "लेकिन बच्चे की सोच में जो लाखों का नुकसान हो रहा है —",
    heroQuote3: "वो दिखता ही नहीं।",
    heroSub: "क्योंकि छोटी सोच, बड़े नुकसान को invisible बना देती है।",
    cards: [
      {
        label: "📖 शिक्षा की असली परिभाषा",
        labelColor: "#C9A84C",
        heading: "Degree मिली — शिक्षा नहीं।",
        border: "rgba(201,168,76,0.25)",
        content: `
          <div style="padding:1.2rem 1.5rem;background:rgba(255,80,80,0.05);border-left:4px solid #ff8080;margin-bottom:1.8rem;">
            <p class="co-body" style="font-style:italic;">"जब PhD holder चपरासी के लिए apply करता है —<br>problem degree की नहीं।<br><strong style='color:#fff'>Problem यह है कि degree ने सोचना नहीं सिखाया।</strong>"</p>
          </div>
          <p class="co-body" style="margin-bottom:1.5rem;">वास्तविक शिक्षा marks, degree या नौकरी नहीं है। वास्तविक शिक्षा दिमाग की ऐसी training है जो व्यक्ति को जीवन की समस्याएं समझने, उनका मूल कारण पहचानने और समाधान खोजने में सक्षम बनाए।</p>
          <div class="co-three-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">⚖️</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">नैतिक</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">सही-गलत की पहचान</div>
            </div>
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">🧠</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">विवेकशील</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">सच-झूठ की समझ</div>
            </div>
            <div style="padding:1.2rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:1.5rem;margin-bottom:0.5rem;">💪</div>
              <div style="font-size:0.95rem;font-weight:600;color:#C9A84C;">साहसी</div>
              <div class="co-body-sm" style="margin-top:0.3rem;">डर के बावजूद कदम</div>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">यही</strong> असली शिक्षा है — और यही सबसे ज़्यादा missing है।</p></div>`
      },
      {
        label: "🪞 समाज का विरोधाभास",
        labelColor: "#7B6CF6",
        heading: "किस्मत को दोष, सिस्टम को दोष — सवाल किसी ने नहीं पूछा।",
        border: "rgba(123,108,246,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">लाखों खर्च हुए। साल बीते। Result: बेरोज़गारी। फिर भी school से कोई सवाल नहीं। शिक्षा व्यवस्था से कोई सवाल नहीं। क्यों?</p>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);border-left:4px solid #C9A84C;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.7;font-style:italic;">"क्योंकि सवाल पूछना उन्हें सिखाया ही नहीं गया।"</p>
          </div>
          <div class="co-two-col">
            <div style="padding:1.2rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Parents क्या करते हैं</div>
              <p class="co-body-sm">✗ किस्मत को दोष</p>
              <p class="co-body-sm">✗ सरकार को दोष</p>
              <p class="co-body-sm">✗ सिस्टम को दोष</p>
              <p class="co-body-sm">✗ School से सवाल नहीं</p>
            </div>
            <div style="padding:1.2rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Parents को क्या करना चाहिए</div>
              <p class="co-body-sm">✓ पूछें: school ने क्या सिखाया?</p>
              <p class="co-body-sm">✓ पूछें: बच्चा सोच सकता है?</p>
              <p class="co-body-sm">✓ पूछें: degree = शिक्षा है?</p>
              <p class="co-body-sm">✓ पूछें: मैं खुद सही सोच रहा हूँ?</p>
            </div>
          </div>`
      },
      {
        label: "🤖 AI की सच्चाई",
        labelColor: "#FF7B54",
        heading: "जब AI exam pass करा सकता है — तो लाखों की फीस किस लिए?",
        border: "rgba(255,100,60,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">आज छात्र exam की तैयारी के लिए AI tools use कर रहे हैं। बहुत से बच्चे सीधे ChatGPT से assignments और exam तैयारी कर रहे हैं। तो एक गंभीर सवाल:</p>
          <div class="co-two-col" style="margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI यह कर सकता है 🤖</div>
              <p class="co-body-sm">✗ Facts और answers देना</p>
              <p class="co-body-sm">✗ Assignments लिखना</p>
              <p class="co-body-sm">✗ Exam की तैयारी</p>
              <p class="co-body-sm">✗ Information देना</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.88rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI यह नहीं कर सकता 🧠</div>
              <p class="co-body-sm">✓ सोचना और judge करना</p>
              <p class="co-body-sm">✓ जीवन के decisions लेना</p>
              <p class="co-body-sm">✓ uncertainty को handle करना</p>
              <p class="co-body-sm">✓ Wisdom देना</p>
            </div>
          </div>
          <div class="co-highlight"><p>भविष्य उसका है जो <strong style="color:#C9A84C">सोच</strong> सकता है — सिर्फ जानकारी रखने वाले का नहीं।</p></div>`
      },
      {
        label: "⚠ चेतावनी",
        labelColor: "#ff8080",
        heading: "एक और degree — एक और queue।",
        border: "rgba(255,80,80,0.2)",
        content: `
          <div style="padding:1.5rem;background:rgba(255,80,80,0.06);border:1px solid rgba(255,80,80,0.25);margin-bottom:1.5rem;">
            <p class="co-body">भारत में <strong style="color:#ff8080">PhD और BTech holders सरकारी नौकरी में चपरासी के लिए apply कर रहे हैं।</strong> यह खबर नहीं — यह हकीकत है। और यह हकीकत हर उस parent के लिए warning है जो सोचता है: <em style="color:#fff">"बस अच्छे marks आ जाएं।"</em></p>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Marks career नहीं बनाते। Thinking career बनाती है।"</p>
          </div>
          <div class="co-highlight"><p>क्या आप अपने बच्चे के लिए भी यही future चाहते हैं — <strong style="color:#ff8080">एक और degree, एक और queue?</strong></p></div>`
      },
      {
        label: "🔍 Parent का खुद का Audit",
        labelColor: "#4A90E2",
        heading: "आप बच्चे में जो चाहते हैं — क्या वो खुद आप में है?",
        border: "rgba(74,144,226,0.2)",
        content: `
          <p class="co-body" style="margin-bottom:1.5rem;">बच्चे से सोचने को कहने से पहले — खुद से ये 5 सवाल ईमानदारी से पूछिए:</p>
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">1. </span>आपकी career advice <strong style="color:#fff">2025 की reality</strong> पर है — या 1995 की?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">2. </span>क्या आप बच्चे की <strong style="color:#fff">हर बात सुनते हैं</strong> — या सिर्फ marks देखते हैं?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">3. </span>क्या आप खुद <strong style="color:#fff">failure को accept</strong> करते हैं — या छुपाते हैं?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">4. </span>क्या आप <strong style="color:#fff">सवाल पूछना encourage</strong> करते हैं — या "बस पढ़ो" कहते हैं?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p class="co-body-sm"><span style="color:#C9A84C;font-weight:700;">5. </span>क्या आप खुद <strong style="color:#fff">नई चीज़ें सीखते हैं</strong> — या बढ़ना बंद कर दिया?</p>
            </div>
          </div>
          <div class="co-highlight"><p><strong style="color:#C9A84C">GITA सिर्फ बच्चे को नहीं — पूरे परिवार की thinking को upgrade करता है।</strong></p></div>`
      },
      {
        label: "💡 GITA क्या करता है",
        labelColor: "#C9A84C",
        heading: "हम academic परीक्षा नहीं — जीवन की हर परीक्षा के लिए तैयार करते हैं।",
        border: "rgba(201,168,76,0.25)",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.8rem;">
            <div class="co-timeline-step">
              <div class="co-timeline-dot">1</div>
              <div><div class="co-timeline-label">Thinking Audit</div>
              <div class="co-timeline-text">बच्चे और parent दोनों का — सोच कहाँ है, सच में जानें</div></div>
            </div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot">2</div>
              <div><div class="co-timeline-label">Gap Identify</div>
              <div class="co-timeline-text">Actual vs expected thinking level — clear picture</div></div>
            </div>
            <div class="co-timeline-line"></div>
            <div class="co-timeline-step">
              <div class="co-timeline-dot" style="border-color:#50C878;color:#50C878;background:rgba(80,200,120,0.08);">3</div>
              <div><div class="co-timeline-label" style="color:#50C878;">GCS Score</div>
              <div class="co-timeline-text">Measurable, documented improvement — सिर्फ certificate नहीं</div></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"यह कोई course नहीं है। यह सोचने की training है।"</p>
          </div>`
      },
      {
        label: "🇮🇳 देश का सवाल",
        labelColor: "#C9A84C",
        heading: "एक सोचने वाला बच्चा — एक बेहतर देश।",
        border: "rgba(201,168,76,0.18)",
        content: `
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#C8D4EA;line-height:2;text-align:center;">
              एक शिक्षित व्यक्ति अपना जीवन बदल सकता है।<br>
              <strong style="color:#fff">एक सोचने वाला व्यक्ति समाज बदल सकता है।</strong><br>
              और जब समाज बदलता है —<br>
              <em style="color:#C9A84C">देश बदलता है।</em>
            </p>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;text-align:center;font-style:italic;">"आज खुद से एक सवाल पूछिए —<br>क्या आपका बच्चा परीक्षा के लिए तैयार हो रहा है,<br><strong style='color:#C9A84C'>या ज़िंदगी के लिए?"</strong></p>
          </div>
          <button onclick="openContact();closeCollegeOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">GITA से जुड़ें →</button>`
      }
    ]
  }
};


function renderCollegeOverlay() {
  const lang = collegeLang;
  const t = CT[lang];

  // HERO
  document.getElementById('co-hero').innerHTML = `
    ${t.heroTag ? `<div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.22em;text-transform:uppercase;margin-bottom:1.8rem;">${t.heroTag}</div>` : ""}
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${t.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${t.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${t.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.8rem;"></div>
    <p style="font-size:1.1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${t.heroSub}</p>`;

  // CARDS — main + parents
  const cardsEl = document.getElementById('co-cards');
  const p = PT[lang];

  // Main college cards
  let cardsHTML = t.cards.map(c => `
    <div class="co-card" style="border-color:${c.border};">
      <span class="co-label" style="color:${c.labelColor};">${c.label}</span>
      <h2 class="co-h2">${c.heading}</h2>
      ${c.content}
    </div>`).join('');

  // Parents divider
  cardsHTML += `
    <div id="co-parents-section" style="margin:1rem 0;">
      <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:0.8rem;">
        <div style="flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent);"></div>
        <div style="text-align:center;padding:0.8rem 2rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);">
          <div style="font-size:1rem;font-weight:700;color:#C9A84C;letter-spacing:0.15em;">${p.dividerLabel}</div>
          <div style="font-size:0.88rem;color:#8A97B8;margin-top:0.3rem;">${p.dividerSub}</div>
        </div>
        <div style="flex:1;height:1px;background:linear-gradient(to left,transparent,rgba(201,168,76,0.4),transparent);"></div>
      </div>
    </div>
    <div style="text-align:center;padding:2.5rem 2rem;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);margin-bottom:0;">
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote2}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#fff;line-height:1.7;font-weight:600;">${p.heroQuote3}</p>
      <div style="width:50px;height:1px;background:rgba(201,168,76,0.4);margin:1.2rem auto;"></div>
      <p style="font-size:1.05rem;color:#B8C8E0;line-height:1.8;">${p.heroSub}</p>
    </div>`;

  // Parents cards
  cardsHTML += p.cards.map(c => `
    <div class="co-card" style="border-color:${c.border};">
      <span class="co-label" style="color:${c.labelColor};">${c.label}</span>
      <h2 class="co-h2">${c.heading}</h2>
      ${c.content}
    </div>`).join('');

  cardsEl.innerHTML = cardsHTML;
}


function setCollegeLang(lang) {
  collegeLang = lang;
  ['EN','HI'].forEach(l => {
    const btn = document.getElementById('coBtn'+l);
    if(!btn) return;
    const active = l === lang.toUpperCase();
    btn.style.background = active ? '#C9A84C' : 'transparent';
    btn.style.color = active ? '#060f1e' : '#8A97B8';
    btn.style.border = active ? 'none' : '1px solid rgba(255,255,255,0.15)';
  });
  renderCollegeOverlay();
  document.getElementById('collegeOverlay').scrollTop = 0;
}

function scrollToParents() {
  const overlay = document.getElementById('collegeOverlay');
  const doScroll = () => {
    const el = document.getElementById('co-parents-section');
    if(el) {
      overlay.scrollTop = el.offsetTop - 60;
    }
  };
  if(!overlay || overlay.style.display === 'none' || overlay.style.display === '') {
    openCollegeOverlay();
    setTimeout(doScroll, 900);
  } else {
    doScroll();
  }
}

function openCollegeOverlay() {
  document.getElementById('collegeOverlay').style.display = 'block';
  document.getElementById('collegeOverlay').scrollTop = 0;
  document.body.style.overflow = 'hidden';
  collegeLang = 'en';
  setCollegeLang('en');
  renderCollegeOverlay();
}

function closeCollegeOverlay() {
  document.getElementById('collegeOverlay').style.display = 'none';
  document.body.style.overflow = '';
}


// ============================================================
// ENGINEERING OVERLAY — BILINGUAL CONTENT (CT_ENG)
// ============================================================
const CT_ENG = {
  en: {
    heroL1: "India produces 15 lakh engineers every year.",
    heroL2: "AI writes the code. Solves the equations.",
    heroL3: "What will your engineer do?",
    heroSub: "Technical skills get you hired. Thinking skills get you promoted — and keep you irreplaceable in the AI era.",
    cards: [
      {
        label: "⚙️ The Engineering Reality Check",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "The Engineer Who Only Codes Is Already Replaceable.",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#ff8080;line-height:1;">15L+</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Engineering graduates per year in India</div>
            </div>
            <div style="text-align:center;padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#ff8080;line-height:1;">80%</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Not employable without retraining — NASSCOM</div>
            </div>
            <div style="text-align:center;padding:1.5rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#C9A84C;line-height:1;">0</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Colleges with structured thinking curriculum</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GitHub Copilot scores top percentile on coding tests. The engineer who only codes is in a race he cannot win. The engineer who thinks — designs the system AI runs on."</p>
          </div>`
      },
      {
        label: "🤖 AI Is Already Inside the Lab",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "AI Writes Code. Designs Circuits. Generates CAD. What Remains?",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">AI does this today 🤖</div>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Writes and debugs code (Copilot, Cursor)</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Solves differential equations</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Generates CAD models (AutoDesk AI)</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Runs simulations and stress tests</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Produces technical documentation</p>
              </div>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">Only humans can do this 🧠</div>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Define the right problem to solve</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Navigate ethical tradeoffs in design</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Integrate systems under uncertainty</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Lead cross-functional teams</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Take decisions with incomplete data</p>
              </div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">The future belongs to engineers who can <strong style="color:#C9A84C">think at the system level</strong> — not execute at the task level.</p>
          </div>`
      },
      {
        label: "📉 The Placement Crisis — Real Numbers",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "Technical Skill Is Assumed. Cognitive Quality Is What Decides.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Google, Microsoft, TCS, Infosys, Wipro — all have added cognitive assessment rounds. Your students are being filtered not on technical knowledge, but on thinking quality. They are failing rounds they were never trained for.</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#ff8080;font-weight:700;">Round 1</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Technical — students prepared</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#FFA500;font-weight:700;">Round 2</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Case / Problem solving — partially prepared</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#C9A84C;font-weight:700;">Round 3</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Cognitive / Systems thinking — <strong style="color:#ff8080">not trained</strong></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GITA-ARC trains the round your students keep failing."</p>
          </div>`
      },
      {
        label: "📋 AICTE + NBA Compliance",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "Accreditation Now Demands What Your Curriculum Cannot Measure.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">AICTE's Outcome-Based Education (OBE) framework and NBA accreditation both require documented cognitive and professional skill development. Generic "soft skills" programs do not satisfy this requirement. GITA-ARC does.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:0.82rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">AICTE OBE</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Program Outcomes 3, 4, 9 — critical thinking, problem analysis, individual & team roles</p>
            </div>
            <div style="padding:1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:0.82rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">NBA Criteria</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Student outcomes — design thinking, ethical reasoning, lifelong learning — all documented</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.82rem;color:#C9A84C;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">GITA-ARC</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">GCS-certified scores — measurable, documented, audit-ready proof of cognitive development</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">One program. Three compliance requirements met.</strong> TPO results + AICTE OBE documentation + NBA criterion evidence — simultaneously.</p>
          </div>`
      },
      {
        label: "⚠️ The Engineering Ethics Gap",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "Bridge Collapses. Software Failures. Medical Devices. All Cognitive Failures.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">The Bhopal gas tragedy. Challenger explosion. Boeing 737 MAX. Therac-25 radiation overdoses. Every catastrophic engineering failure in history was not a technical failure — it was a cognitive and ethical failure under pressure.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.8rem;">What colleges teach</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Engineering Ethics as a one-semester elective<br>✗ Professional codes of conduct (memorised)<br>✗ Case studies read, not applied<br>✗ Zero decision-making under uncertainty training</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What GITA-ARC builds</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Live ethical decision simulations<br>✓ Systems consequence mapping<br>✓ Cognitive bias identification in engineering contexts<br>✓ GCS-certified ethical reasoning score</p>
            </div>
          </div>`
      },
      {
        label: "🎯 GITA-ARC — The Program",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "Engineering Intelligence Certification for the AI Era.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA-ARC (Advanced Reasoning Certification) is designed specifically for engineering and technical colleges. It runs alongside the existing curriculum — no timetable disruption, no extra faculty load.</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M1</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Systems Thinking for Engineers</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">First Principles analysis, causal chain mapping, multi-variable problem decomposition — the mental models top engineers use.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M2</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Decision Quality Under Uncertainty</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Probabilistic thinking, cognitive bias recognition, decision frameworks used by NASA, McKinsey, and top engineering firms.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M3</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Engineering Ethics & Consequence Mapping</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Live ethical dilemma simulations in engineering contexts — structural, software, biomedical, chemical. Not theory — applied judgment.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M4</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">AI-Era Cognitive Positioning</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">How to work with AI tools while maintaining cognitive superiority — prompt engineering, AI output evaluation, human-AI collaboration protocols.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">M5</div>
              <div><div style="font-size:0.82rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">GCS Certification — Engineering Track</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Global Cognitive Score — engineering-specific cognitive profile. Shared directly with recruiters. Blockchain-verified. Globally portable.</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Extra faculty or periods needed</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">1 Sem</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Pre-final year integration recommended</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Certified output per student</div>
            </div>
          </div>`
      },
      {
        label: "📈 TPO Transformation",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "From Placement Office to Cognitive Career Centre.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA's TPO program transforms your Training & Placement Office from a reactive coordination desk into a proactive cognitive career development centre — with measurable outcomes companies trust.</p>
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="display:flex;gap:1.2rem;align-items:flex-start;">
              <div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Cognitive Audit — Sem 5</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Every student baseline-assessed. Individual cognitive profile created. Gap identified before final year begins.</p></div>
            </div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;">
              <div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA-ARC Training — Sem 6/7</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">5-module program integrated into existing schedule. Faculty briefed. Zero additional infrastructure.</p></div>
            </div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;">
              <div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">3</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Mock Cognitive Rounds — Sem 7</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Simulated Google, Microsoft, TCS-style cognitive assessment rounds. Full debrief with individual improvement plans.</p></div>
            </div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;">
              <div style="width:36px;height:36px;border:2px solid #50C878;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#50C878;background:rgba(80,200,120,0.08);flex-shrink:0;">4</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certified — Placement Season</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Every placed student carries a verified GCS score. Recruiters get cognitive benchmarks alongside academic transcripts. Your placement rate improves — measurably.</p></div>
            </div>
          </div>`
      },
      {
        label: "🏆 GITA Transformation Vision",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.18)",
        heading: "10,000 Engineering Colleges. Zero Thinking Certification. GITA Changes That.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);">
              <div style="font-size:0.82rem;color:#ff8080;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Problem</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">10,000+ engineering colleges produce graduates who cannot pass cognitive assessment rounds at top companies</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.82rem;color:#C9A84C;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Gap</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">No structured, measurable cognitive development program exists anywhere in Indian engineering education</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.15);">
              <div style="font-size:0.82rem;color:#50C878;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Opportunity</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">First mover in cognitive certification for engineering — GITA becomes the standard every recruiter expects</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);text-align:center;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;font-style:italic;">"The college that gives India's first GCS-certified batch<br>becomes the benchmark every engineering college is measured against."</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#C9A84C;margin-bottom:0.5rem;">3 Reasons to Partner Now</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">① First-mover advantage — only GITA partner college in your region<br>② Placement differentiation — GCS score on every student's profile<br>③ Accreditation ready — AICTE OBE + NBA criterion documentation</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#C9A84C;margin-bottom:0.5rem;">What You Get</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">① GITA-ARC full program delivery<br>② TPO training and support<br>③ Faculty development module<br>④ GCS certification for every student<br>⑤ Recruiter network access</p>
            </div>
          </div>`
      },
      {
        label: "🤝 Partner With GITA",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Start with One Batch. Transform Your College's Identity.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Starter</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">One Department</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Pilot with CSE / Mech / Civil<br>60–120 students<br>1 semester</p>
            </div>
            <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Recommended</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">Pre-Final Year</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Entire Sem 6 batch<br>Full GITA-ARC program<br>TPO integration included</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Full College</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">All 4 Years</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Year-wise cognitive curriculum<br>Faculty trained<br>Institutional MOU</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);margin-bottom:1.5rem;">
            <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">30-Day Launch Roadmap</div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;">
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 1-5</div><div style="font-size:0.78rem;color:#C8D4EA;">MOU signed &amp; onboarding</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 6-10</div><div style="font-size:0.78rem;color:#C8D4EA;">Cognitive Audit conducted</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 11-15</div><div style="font-size:0.78rem;color:#C8D4EA;">Gap report delivered</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 16-20</div><div style="font-size:0.78rem;color:#C8D4EA;">Faculty briefing &amp; schedule</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);"><div style="font-size:0.75rem;color:#50C878;font-weight:700;margin-bottom:0.3rem;">Day 21-30</div><div style="font-size:0.78rem;color:#C8D4EA;">Program begins</div></div>
            </div>
          </div>
          <button onclick="closeEngOverlay()" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Request Partnership Discussion →</button>`
      },
      {
        label: "💰 Investment & MOU",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Transparent Pricing. Risk-Free Start. Full Partnership When You're Ready.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.72rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Pilot</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹1,50,000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">1 Department · 1 Semester<br>Up to 120 students<br>Full GITA-ARC delivery</div>
            </div>
            <div style="padding:1.8rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Full MOU Partnership</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹4,50,000<span style="font-size:1rem;font-weight:400;">/year</span></div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full College · All Departments<br>Year-wise cognitive curriculum<br>Faculty training included</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Per Student</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">₹1,250 (Pilot) · ₹750 (MOU)</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Faculty Training</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">Included in MOU · ₹8,000 standalone</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">GCS Certification</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">Included for every student</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ Pilot fee fully adjustable against annual MOU if signed within 3 months &nbsp;·&nbsp; ✦ NAAC/NBA accreditation documentation included at no extra cost</p>
          </div>
          <button onclick="openMouOverlay('technical');closeEngOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Download MOU & Start Partnership →</button>`
      }
    ]
  },
  hi: {
    heroL1: "भारत हर साल 15 लाख engineers produce करता है।",
    heroL2: "AI code लिखता है। Equations solve करता है।",
    heroL3: "आपका engineer क्या करेगा?",
    heroSub: "Technical skills hire करवाती हैं। Thinking skills promote करवाती हैं — और AI era में irreplaceable बनाती हैं।",
    cards: [
      {
        label: "⚙️ Engineering की असली Reality",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "वो Engineer जो सिर्फ Code करता है — Already Replaceable है।",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-bottom:1.8rem;">
            <div style="text-align:center;padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#ff8080;line-height:1;">15L+</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Engineering graduates हर साल — भारत</div>
            </div>
            <div style="text-align:center;padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#ff8080;line-height:1;">80%</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Retraining के बिना employable नहीं — NASSCOM</div>
            </div>
            <div style="text-align:center;padding:1.5rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:700;color:#C9A84C;line-height:1;">0</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.5rem;">Colleges with structured thinking curriculum</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GitHub Copilot coding tests में top percentile score करता है। जो engineer सिर्फ code करना जानता है वो एक ऐसी race में है जो वो जीत नहीं सकता। जो engineer सोचता है — वो AI को direct करता है।"</p>
          </div>`
      },
      {
        label: "🤖 AI Lab में Already आ चुका है",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "AI Code लिखता है। Circuits Design करता है। CAD Generate करता है। क्या बचा?",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">AI आज यह करता है 🤖</div>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Code लिखता और debug करता है</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Differential equations solve करता है</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ CAD models generate करता है</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Simulations और stress tests run करता है</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✗ Technical documentation produce करता है</p>
              </div>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">सिर्फ Human यह कर सकता है 🧠</div>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ सही problem define करना</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Design में ethical tradeoffs navigate करना</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Uncertainty में systems integrate करना</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Cross-functional teams lead करना</p>
                <p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">✓ Incomplete data में decisions लेना</p>
              </div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">भविष्य उन engineers का है जो <strong style="color:#C9A84C">system level पर सोच</strong> सकते हैं — task level पर execute करने वालों का नहीं।</p>
          </div>`
      },
      {
        label: "📉 Placement Crisis — असली संख्याएं",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "Technical Skill Assumed है। Cognitive Quality Decide करती है।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Google, Microsoft, TCS, Infosys, Wipro — सभी ने cognitive assessment rounds add किए हैं। आपके students technical knowledge पर नहीं — thinking quality पर filter हो रहे हैं। वो rounds fail कर रहे हैं जिनके लिए उन्हें कभी train नहीं किया गया।</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#ff8080;font-weight:700;">Round 1</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Technical — students तैयार हैं</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#FFA500;font-weight:700;">Round 2</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Case / Problem solving — partially</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.8rem;color:#C9A84C;font-weight:700;">Round 3</div>
              <div style="font-size:0.9rem;color:#B8C8E0;margin-top:0.4rem;">Cognitive — <strong style="color:#ff8080">train नहीं किया गया</strong></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GITA-ARC वो round train करता है जिसमें आपके students fail होते रहे हैं।"</p>
          </div>`
      },
      {
        label: "📋 AICTE + NBA Compliance",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "Accreditation अब वो माँगती है जो आपका Curriculum Measure नहीं कर सकता।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">AICTE का Outcome-Based Education (OBE) framework और NBA accreditation दोनों documented cognitive और professional skill development require करते हैं। Generic "soft skills" programs यह satisfy नहीं करते। GITA-ARC करता है।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:0.82rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">AICTE OBE</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Program Outcomes 3, 4, 9 — critical thinking, problem analysis, individual & team roles — documented</p>
            </div>
            <div style="padding:1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:0.82rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">NBA Criteria</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Student outcomes — design thinking, ethical reasoning, lifelong learning — सब documented</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.82rem;color:#C9A84C;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">GITA-ARC</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">GCS-certified scores — measurable, documented, audit-ready cognitive development का proof</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">एक program। तीन compliance requirements।</strong> TPO results + AICTE OBE documentation + NBA criterion evidence — simultaneously।</p>
          </div>`
      },
      {
        label: "⚠️ Engineering Ethics Gap",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "Bridge Collapse। Software Failure। Medical Devices। सब Cognitive Failures हैं।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Bhopal gas tragedy। Challenger explosion। Boeing 737 MAX। इतिहास की हर catastrophic engineering failure technical failure नहीं थी — pressure में cognitive और ethical failure थी।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.8rem;">Colleges क्या पढ़ाते हैं</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Engineering Ethics — one semester elective<br>✗ Professional codes of conduct (rote)<br>✗ Case studies पढ़े, apply नहीं<br>✗ Uncertainty में decision training — zero</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GITA-ARC क्या build करता है</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Live ethical decision simulations<br>✓ Systems consequence mapping<br>✓ Engineering contexts में cognitive bias identification<br>✓ GCS-certified ethical reasoning score</p>
            </div>
          </div>`
      },
      {
        label: "🎯 GITA-ARC — The Program",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "AI Era के लिए Engineering Intelligence Certification।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA-ARC (Advanced Reasoning Certification) engineering और technical colleges के लिए specifically design किया गया है। Existing curriculum के साथ चलता है — कोई timetable disruption नहीं, कोई extra faculty load नहीं।</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M1</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Engineers के लिए Systems Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">First Principles analysis, causal chain mapping, multi-variable problem decomposition — top engineers के mental models।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M2</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Uncertainty में Decision Quality</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Probabilistic thinking, cognitive bias recognition, NASA, McKinsey और top engineering firms के decision frameworks।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M3</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Engineering Ethics और Consequence Mapping</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Live ethical dilemma simulations — structural, software, biomedical, chemical engineering contexts में। Theory नहीं — applied judgment।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M4</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">AI-Era Cognitive Positioning</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">AI tools के साथ cognitive superiority maintain करते हुए काम करना — prompt engineering, AI output evaluation, human-AI collaboration।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">M5</div>
              <div><div style="font-size:0.82rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">GCS Certification — Engineering Track</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Global Cognitive Score — engineering-specific cognitive profile। Recruiters को directly share होता है। Blockchain-verified। Globally portable।</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Extra faculty या periods की ज़रूरत</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">1 Sem</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Pre-final year integration recommended</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Certified output per student</div>
            </div>
          </div>`
      },
      {
        label: "📈 TPO का कायाकल्प",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "Placement Office से Cognitive Career Centre तक।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA का TPO program आपके Training & Placement Office को reactive coordination desk से proactive cognitive career development centre में transform करता है — measurable outcomes के साथ जो companies trust करती हैं।</p>
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="display:flex;gap:1.2rem;align-items:flex-start;"><div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">1</div><div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Cognitive Audit — Sem 5</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">हर student का baseline assessment। Individual cognitive profile। Final year से पहले gap identify।</p></div></div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;"><div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">2</div><div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA-ARC Training — Sem 6/7</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">5-module program existing schedule में integrate। Faculty briefed। Zero additional infrastructure।</p></div></div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;"><div style="width:36px;height:36px;border:2px solid #C9A84C;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#C9A84C;background:rgba(201,168,76,0.08);flex-shrink:0;">3</div><div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Mock Cognitive Rounds — Sem 7</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Google, Microsoft, TCS-style cognitive assessment rounds simulate। Full debrief with individual improvement plans।</p></div></div>
            <div style="width:1px;height:20px;background:rgba(201,168,76,0.2);margin:0 0 0 17px;"></div>
            <div style="display:flex;gap:1.2rem;align-items:flex-start;"><div style="width:36px;height:36px;border:2px solid #50C878;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.82rem;font-weight:700;color:#50C878;background:rgba(80,200,120,0.08);flex-shrink:0;">4</div><div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certified — Placement Season</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">हर placed student verified GCS score carry करता है। Recruiters को academic transcripts के साथ cognitive benchmarks मिलते हैं। Placement rate — measurably improve।</p></div></div>
          </div>`
      },
      {
        label: "🏆 GITA का Vision",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.18)",
        heading: "10,000 Engineering Colleges। Zero Thinking Certification। GITA यह बदलता है।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);">
              <div style="font-size:0.82rem;color:#ff8080;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">समस्या</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">10,000+ engineering colleges ऐसे graduates produce कर रहे हैं जो top companies के cognitive assessment rounds pass नहीं कर सकते</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.82rem;color:#C9A84C;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Gap</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Indian engineering education में कोई structured, measurable cognitive development program exist नहीं करता</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.15);">
              <div style="font-size:0.82rem;color:#50C878;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Opportunity</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Engineering cognitive certification में first mover — GITA वो standard बनता है जो हर recruiter expect करता है</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);text-align:center;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;font-style:italic;">"जो college India का पहला GCS-certified batch देता है<br>वो benchmark बन जाता है जिससे हर engineering college compare होता है।"</p>
          </div>`
      },
      {
        label: "🤝 GITA के साथ Partner करें",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "एक Batch से शुरू करें। अपने College की Identity बदलें।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Starter</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">एक Department</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">CSE / Mech / Civil pilot<br>60–120 students<br>1 semester</p>
            </div>
            <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Recommended</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">Pre-Final Year</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Entire Sem 6 batch<br>Full GITA-ARC program<br>TPO integration included</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Full College</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">सभी 4 साल</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Year-wise cognitive curriculum<br>Faculty trained<br>Institutional MOU</p>
            </div>
          </div>
          <button onclick="closeEngOverlay()" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Partnership Discussion शुरू करें →</button>`
      },
      {
        label: "💰 Investment और MOU",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Transparent Pricing। Risk-Free शुरुआत। जब तैयार हों — Full Partnership।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.72rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Pilot</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹1,50,000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">1 Department · 1 Semester<br>120 students तक<br>Full GITA-ARC delivery</div>
            </div>
            <div style="padding:1.8rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Full MOU Partnership</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹4,50,000<span style="font-size:1rem;font-weight:400;">/year</span></div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full College · सभी Departments<br>Year-wise cognitive curriculum<br>Faculty training included</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Per Student</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">₹1,250 (Pilot) · ₹750 (MOU)</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Faculty Training</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">MOU में included · ₹8,000 standalone</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">GCS Certification</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">हर student के लिए included</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ Pilot fee 3 महीने में MOU sign होने पर fully adjust होती है &nbsp;·&nbsp; ✦ NAAC/NBA accreditation documentation बिना extra cost के included</p>
          </div>
          <button onclick="openMouOverlay('technical');closeEngOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">MOU Download करें और Partnership शुरू करें →</button>`
      }
    ]
  }
};


// ============================================================
// ENGINEERING OVERLAY — RENDER ENGINE
// ============================================================
let engLang = 'en';

function renderEngOverlay() {
  const t = CT_ENG[engLang];

  document.getElementById('eng-hero').innerHTML = `
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${t.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${t.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${t.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.8rem;"></div>
    <p style="font-size:1.1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${t.heroSub}</p>`;

  const cardsEl = document.getElementById('eng-cards');
  cardsEl.innerHTML = t.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.4rem 2.8rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2.1rem);font-weight:300;color:#fff;line-height:1.4;margin-bottom:1.6rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('');

  renderEngParents(engLang);
}

function setEngLang(lang) {
  engLang = lang;
  const enBtn = document.getElementById('engBtnEN');
  const hiBtn = document.getElementById('engBtnHI');
  if(enBtn && hiBtn) {
    enBtn.style.background = lang==='en' ? '#C9A84C' : 'transparent';
    enBtn.style.color      = lang==='en' ? '#060f1e' : '#8A97B8';
    enBtn.style.border     = lang==='en' ? 'none' : '1px solid rgba(255,255,255,0.15)';
    hiBtn.style.background = lang==='hi' ? '#C9A84C' : 'transparent';
    hiBtn.style.color      = lang==='hi' ? '#060f1e' : '#8A97B8';
    hiBtn.style.border     = lang==='hi' ? 'none' : '1px solid rgba(255,255,255,0.15)';
  }
  renderEngOverlay();
  document.getElementById('engOverlay').scrollTop = 0;
}

function openEngOverlay() {
  engLang = 'en';
  renderEngOverlay();
  const ov = document.getElementById('engOverlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  // Reset lang btns
  document.getElementById('engBtnEN').style.background = '#C9A84C';
  document.getElementById('engBtnEN').style.color = '#060f1e';
  document.getElementById('engBtnEN').style.border = 'none';
  document.getElementById('engBtnHI').style.background = 'transparent';
  document.getElementById('engBtnHI').style.color = '#8A97B8';
  document.getElementById('engBtnHI').style.border = '1px solid rgba(255,255,255,0.15)';
  document.getElementById('engPAEN').style.background = '#C9A84C';
  document.getElementById('engPAEN').style.color = '#060f1e';
  document.getElementById('engPAHI').style.background = 'transparent';
  document.getElementById('engPAHI').style.color = '#8A97B8';
}

function closeEngOverlay() {
  document.getElementById('engOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function scrollToEngParents() {
  const ov = document.getElementById('engOverlay');
  const el = document.getElementById('eng-parents-section');
  const doScroll = () => { if(el) ov.scrollTop = el.offsetTop - 60; };
  if(!ov || ov.style.display === 'none' || ov.style.display === '') {
    openEngOverlay();
    setTimeout(doScroll, 900);
  } else { doScroll(); }
}

function setEngParentsLang(lang) {
  renderEngParents(lang);
  const enBtn = document.getElementById('engPAEN');
  const hiBtn = document.getElementById('engPAHI');
  if(enBtn && hiBtn) {
    enBtn.style.background = lang==='en' ? '#C9A84C' : 'transparent';
    enBtn.style.color      = lang==='en' ? '#060f1e' : '#8A97B8';
    hiBtn.style.background = lang==='hi' ? '#C9A84C' : 'transparent';
    hiBtn.style.color      = lang==='hi' ? '#060f1e' : '#8A97B8';
  }
  const ov = document.getElementById('engOverlay');
  const el = document.getElementById('eng-parents-section');
  if(ov && el) setTimeout(() => { ov.scrollTop = el.offsetTop - 60; }, 50);
}

function renderEngParents(lang) {
  const el = document.getElementById('eng-parents-section');
  if(!el) return;
  const isHi = (lang === 'hi');
  const p = isHi ? PT.hi : PT.en;
  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:0.8rem;">
      <div style="flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent);"></div>
      <div style="text-align:center;padding:0.8rem 2rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);">
        <div style="font-size:1rem;font-weight:700;color:#C9A84C;letter-spacing:0.15em;">${p.dividerLabel}</div>
        <div style="font-size:0.88rem;color:#8A97B8;margin-top:0.3rem;">${p.dividerSub}</div>
      </div>
      <div style="flex:1;height:1px;background:linear-gradient(to left,transparent,rgba(201,168,76,0.4),transparent);"></div>
    </div>
    <div style="text-align:center;padding:2.5rem 2rem;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);margin-bottom:2rem;">
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote2}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#fff;line-height:1.7;font-weight:600;">${p.heroQuote3}</p>
      <div style="width:50px;height:1px;background:rgba(201,168,76,0.4);margin:1.2rem auto;"></div>
      <p style="font-size:1.05rem;color:#B8C8E0;line-height:1.8;">${p.heroSub}</p>
    </div>
    ${p.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.2rem 2.5rem;margin-bottom:1.5rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2rem);font-weight:300;color:#fff;line-height:1.45;margin-bottom:1.4rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('')}`;
}


// ============================================================
// COACHES & CONSULTANTS OVERLAY — BILINGUAL (CT_COACHES)
// ============================================================
const CT_COACHES = {
  en: {
    heroL1: "You help people transform.",
    heroL2: "But you are working from within a single framework.",
    heroL3: "GITA gives you the world's first standardised thinking measurement — and makes your transformation work measurable, credentialed, and irreplaceable by AI.",
    heroSub: "Life coaches, executive coaches, business consultants, trainers — all work with thinking. None have a standardised tool to measure it before and after. GCS is that tool. GITA makes your work provable.",
    cards: [
      {
        label: "🌟 Wall of Unlimited Thinkers",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "They All Started with One Degree. Thinking Opened Everything Else.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">Every person below started exactly where you are — with a professional credential, a defined track, and the world's expectation that they stay on it. They didn't. Not because they had more degrees — but because their thinking had no ceiling.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT Engineer → World Economist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Raghuram Rajan</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Delhi → IIM → MIT PhD → RBI Governor → University of Chicago Professor. The degree gave him tools. Thinking made him a global voice on economics, democracy, and society.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT → IAS → Singer</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Kashish Mittal</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Bombay → IAS officer → left to pursue music full-time. India's most talked-about career pivot. Degrees gave him options. Thinking gave him the courage to choose joy over convention.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 CA → YouTuber/Speaker</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Rahul Malodia</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Qualified CA → India's most-watched business educator on YouTube. Millions follow him not for CA knowledge — but for the thinking frameworks he teaches. He left the track and built a highway.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → President of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">APJ Abdul Kalam</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Aerospace engineer → missile scientist → DRDO chief → President of India. Engineering gave him precision. Thinking gave him vision. He is remembered not as a scientist — but as the man who dared India to dream.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → Author → Philanthropist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Sudha Murthy</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">First female engineer at TATA Motors → co-founded Infosys → bestselling author → Chairperson Infosys Foundation → Rajya Sabha MP. One degree. Five identities. Unlimited thinking.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 No Professional Degree → PM of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Narendra Modi</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">No IIT. No IIM. No professional degree. Prime Minister of 1.4 billion people. The most powerful evidence that thinking quality — not credential quality — determines how far you go.</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"None of them had unlimited degrees.<br>All of them had unlimited thinking.<br><strong style='color:#C9A84C'>That is what GITA builds and certifies.</strong>"</p>
          </div>`
      },
      {
        label: "🔍 The Coaching Industry Problem",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "You Produce Transformation. You Cannot Prove It. That Is Your Biggest Business Problem.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Every coach and consultant faces the same challenge: clients feel better, perform better, think better — but there is no standardised, verifiable measurement of that improvement. This makes coaching hard to sell to organisations, hard to justify to sponsors, and impossible to defend against AI tools that claim to do the same thing cheaper.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Without GCS measurement</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ "Clients feel better" — not provable<br>✗ Cannot show ROI to corporate sponsors<br>✗ Commodity in a saturated market<br>✗ AI tools undercut your pricing<br>✗ Every coach makes the same claims</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">With GITA GCS certification</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Before/after GCS score — measurable proof<br>✓ Corporate L&D ROI documentation<br>✓ Defensible premium positioning<br>✓ AI cannot replace cognitive measurement<br>✓ Only GITA-certified coaches can issue GCS</p>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"Stop working on what people think about. Start measuring how well they think — before and after you work with them."</p>
          </div>`
      },
      {
        label: "🤖 AI Will Replace Coaches Who Cannot Prove Results",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "AI Can Deliver Generic Coaching Content. It Cannot Deliver GCS-Certified Cognitive Transformation.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">ChatGPT can now deliver motivational frameworks, goal-setting templates, and productivity systems — the content that most coaches sell. The coaches who will thrive are those whose work produces something AI cannot: a verified, standardised, before-and-after improvement in cognitive quality.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI replaces this coaching ❌</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Generic frameworks and templates<br>Productivity and habit systems<br>Motivational content delivery<br>Goal-setting worksheets<br>Generic mindset scripts</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI cannot replace this ✓</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">GCS-measured cognitive transformation<br>Personalised thinking quality development<br>Before/after score with certified credential<br>Human judgment on complex cognitive gaps<br>GITA-licensed practitioner authority</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">The GITA Practitioner Certification makes you the only person in your market who can issue a GCS score.</strong> That is a legally licensed, AI-proof competitive moat.</p>
          </div>`
      },
      {
        label: "🧭 The GITA Practitioner License",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "License the World's First Standardised Thinking Framework. Add GCS to Your Practice.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA Practitioner Certification gives you the tools, the framework, the measurement system, and the brand authority to deliver GCS-certified cognitive transformation to individuals and organisations. Not a course — a licensed practice upgrade.</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">L1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA Associate Practitioner</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Use GCS assessments with individual clients. Issue GITA-backed cognitive baseline reports. Integrate thinking quality measurement into your existing coaching methodology.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">L2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA Certified Thinking Coach</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Full TPO delivery license. Run GITA-certified 12-week programs independently. Issue GCS certificates to clients. Eligible for GITA referral network and corporate tie-ups.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">L3</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">White-Label GITA Practice</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Run GITA audits and TPO programs under your own brand name. GITA framework, your brand, your client relationships. For established coaches building institutional practices.</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">GCS</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Only practitioners can issue scores</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">AI-Proof</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Standardised measurement AI cannot replicate</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">3×</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Average premium increase for certified coaches</div>
            </div>
          </div>`
      },
      {
        label: "💰 Practitioner Investment",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "Invest Once. Build an AI-Proof Practice That Compounds.",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Associate</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹15,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS audit access<br>Client report generation<br>GITA Associate credential</div>
            </div>
            <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Certified Coach</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹45,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full TPO delivery license<br>GCS certification authority<br>Corporate referral network</div>
            </div>
            <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">White-Label</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.3rem;">₹75,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Own-brand delivery<br>Institutional program rights<br>Full GITA framework access</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ ROI: One corporate contract recovers the entire investment &nbsp;·&nbsp; ✦ Practice development support included &nbsp;·&nbsp; ✦ Marketing materials, pitch decks, client proposals provided</p>
          </div>
          <button onclick="openContact();closeCoachesOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Explore Practitioner License →</button>`
      }
    ]
  },
  hi: {
    heroL1: "आप लोगों को transform करने में मदद करते हैं।",
    heroL2: "लेकिन आप एक ही framework के अंदर से काम कर रहे हैं।",
    heroL3: "GITA आपको दुनिया का पहला standardised thinking measurement देती है — और आपके transformation work को measurable, credentialed, और AI-proof बनाती है।",
    heroSub: "Life coaches, executive coaches, business consultants, trainers — सब thinking के साथ काम करते हैं। किसी के पास उसे पहले और बाद में measure करने का standardised tool नहीं है। GCS वो tool है। GITA आपके काम को provable बनाती है।",
    cards: [
      {
        label: "🌟 Unlimited Thinkers की दीवार",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "इन सबने एक Degree से शुरू किया। Thinking ने बाकी सब खोला।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">नीचे हर इंसान ने ठीक वहीं से शुरू किया जहाँ आप हैं — एक professional credential, एक defined track, और दुनिया की यह expectation कि वो उसी पर रहें। वो नहीं रुके। इसलिए नहीं कि उनके पास ज़्यादा degrees थीं — बल्कि इसलिए कि उनकी thinking की कोई ceiling नहीं थी।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT Engineer → World Economist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">रघुराम राजन</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Delhi → IIM → MIT PhD → RBI Governor → University of Chicago Professor। Degree ने tools दिए। Thinking ने उन्हें economics, democracy और society पर global voice बनाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT → IAS → Singer</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">काशिश मित्तल</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Bombay → IAS officer → music के लिए छोड़ा। India का सबसे चर्चित career pivot। Degrees ने options दिए। Thinking ने convention के बजाय joy चुनने का साहस दिया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 CA → YouTuber/Speaker</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">राहुल मालोदिया</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Qualified CA → India के सबसे ज़्यादा देखे जाने वाले business educator on YouTube। लाखों उन्हें CA knowledge के लिए नहीं — thinking frameworks के लिए follow करते हैं। Track छोड़ा और highway बनाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → President of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">APJ अब्दुल कलाम</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Aerospace engineer → missile scientist → DRDO chief → President of India। Engineering ने precision दी। Thinking ने vision दिया। वो scientist के रूप में नहीं — बल्कि उस इंसान के रूप में याद किए जाते हैं जिसने India को सपने देखना सिखाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → Author → Philanthropist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">सुधा मूर्ति</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">TATA Motors की पहली महिला engineer → Infosys co-founded → bestselling author → Infosys Foundation Chairperson → Rajya Sabha MP। एक degree। पाँच identities। Unlimited thinking।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 कोई Professional Degree नहीं → PM of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">नरेंद्र मोदी</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">कोई IIT नहीं। कोई IIM नहीं। कोई professional degree नहीं। 140 करोड़ लोगों के Prime Minister। सबसे powerful evidence कि thinking quality — credential quality नहीं — तय करती है आप कितना आगे जाएंगे।</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"इनमें से किसी के पास unlimited degrees नहीं थीं।<br>सबके पास unlimited thinking थी।<br><strong style='color:#C9A84C'>यही GITA build और certify करती है।</strong>"</p>
          </div>`
      },
      {
        label: "🔍 Coaching Industry की समस्या",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "आप Transformation Produce करते हैं। Prove नहीं कर सकते। यही आपकी सबसे बड़ी Business Problem है।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">हर coach और consultant same challenge face करता है: clients better feel करते हैं, better perform करते हैं, better think करते हैं — लेकिन उस improvement का कोई standardised, verifiable measurement नहीं है। इससे coaching organisations को sell करना मुश्किल है, sponsors को justify करना कठिन है, और AI tools के खिलाफ defend करना impossible जो claim करते हैं वही काम सस्ते में करने का।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">GCS measurement के बिना</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ "Clients better feel करते हैं" — provable नहीं<br>✗ Corporate sponsors को ROI नहीं दिखा सकते<br>✗ Saturated market में commodity<br>✗ AI tools pricing undercut करते हैं<br>✗ हर coach same claims करता है</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GITA GCS certification के साथ</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Before/after GCS score — measurable proof<br>✓ Corporate L&D ROI documentation<br>✓ Defensible premium positioning<br>✓ AI cognitive measurement replace नहीं कर सकता<br>✓ सिर्फ GITA-certified coaches GCS issue कर सकते हैं</p>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"लोग क्या सोचते हैं उस पर काम करना बंद करें। वो कितना अच्छा सोचते हैं — उसे measure करना शुरू करें — आपके साथ काम करने से पहले और बाद में।"</p>
          </div>`
      },
      {
        label: "🤖 AI उन Coaches को Replace करेगा जो Results Prove नहीं कर सकते",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "AI Generic Coaching Content Deliver कर सकता है। GCS-Certified Cognitive Transformation नहीं।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">ChatGPT अब motivational frameworks, goal-setting templates और productivity systems deliver कर सकता है — वो content जो ज़्यादातर coaches बेचते हैं। जो coaches thrive करेंगे वो हैं जिनका काम कुछ ऐसा produce करेगा जो AI नहीं कर सकता: cognitive quality में verified, standardised, before-and-after improvement।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI यह coaching replace करेगा ❌</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Generic frameworks और templates<br>Productivity और habit systems<br>Motivational content delivery<br>Goal-setting worksheets<br>Generic mindset scripts</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">AI यह replace नहीं कर सकता ✓</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">GCS-measured cognitive transformation<br>Personalised thinking quality development<br>Certified credential के साथ before/after score<br>Complex cognitive gaps पर human judgment<br>GITA-licensed practitioner authority</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">GITA Practitioner Certification आपको अपने market में एकमात्र ऐसा व्यक्ति बनाती है जो GCS score issue कर सकता है।</strong> यह एक legally licensed, AI-proof competitive moat है।</p>
          </div>`
      },
      {
        label: "🧭 GITA Practitioner License",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "दुनिया का पहला Standardised Thinking Framework License करें। GCS अपनी Practice में Add करें।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA Practitioner Certification आपको tools, framework, measurement system, और brand authority देती है — individuals और organisations को GCS-certified cognitive transformation deliver करने के लिए। कोई course नहीं — एक licensed practice upgrade।</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">L1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA Associate Practitioner</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Individual clients के साथ GCS assessments use करें। GITA-backed cognitive baseline reports issue करें। अपनी existing coaching methodology में thinking quality measurement integrate करें।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">L2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GITA Certified Thinking Coach</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Full TPO delivery license। Independently GITA-certified 12-week programs run करें। Clients को GCS certificates issue करें। GITA referral network और corporate tie-ups के लिए eligible।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">L3</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">White-Label GITA Practice</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">अपने brand name के under GITA audits और TPO programs run करें। GITA framework, आपका brand, आपके client relationships। Established coaches के लिए जो institutional practices build कर रहे हैं।</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">GCS</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">सिर्फ practitioners scores issue कर सकते हैं</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">AI-Proof</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Standardised measurement जो AI replicate नहीं कर सकता</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">3×</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Certified coaches का average premium increase</div>
            </div>
          </div>`
      },
      {
        label: "💰 Practitioner Investment",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "एक बार Invest करें। AI-Proof Practice बनाएं जो Compound करे।",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Associate</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹15,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS audit access<br>Client report generation<br>GITA Associate credential</div>
            </div>
            <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Certified Coach</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹45,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full TPO delivery license<br>GCS certification authority<br>Corporate referral network</div>
            </div>
            <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">White-Label</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.3rem;">₹75,000</div>
              <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Own-brand delivery<br>Institutional program rights<br>Full GITA framework access</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ ROI: एक corporate contract पूरा investment recover करता है &nbsp;·&nbsp; ✦ Practice development support included &nbsp;·&nbsp; ✦ Marketing materials, pitch decks, client proposals provided</p>
          </div>
          <button onclick="openContact();closeCoachesOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Practitioner License Explore करें →</button>`
      }
    ]
  }
};

// ============================================================
// COACHES OVERLAY RENDER ENGINE
// ============================================================
let coachLang = 'en';

function renderCoachesOverlay() {
  const t = CT_COACHES[coachLang];
  document.getElementById('coach-hero').innerHTML = `
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${t.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${t.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${t.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.8rem;"></div>
    <p style="font-size:1.1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${t.heroSub}</p>`;
  document.getElementById('coach-cards').innerHTML = t.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.4rem 2.8rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2.1rem);font-weight:300;color:#fff;line-height:1.4;margin-bottom:1.6rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('');
}

function setCoachLang(lang) {
  coachLang = lang;
  ['EN','HI'].forEach(l => {
    const btn = document.getElementById('coachBtn'+l);
    if(!btn) return;
    btn.style.background = l===lang.toUpperCase() ? '#C9A84C' : 'transparent';
    btn.style.color      = l===lang.toUpperCase() ? '#060f1e' : '#8A97B8';
    btn.style.border     = l===lang.toUpperCase() ? 'none' : '1px solid rgba(255,255,255,0.15)';
  });
  renderCoachesOverlay();
  document.getElementById('coachesOverlay').scrollTop = 0;
}

function openCoachesOverlay() {
  coachLang = 'en';
  renderCoachesOverlay();
  const ov = document.getElementById('coachesOverlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  document.getElementById('coachBtnEN').style.background = '#C9A84C';
  document.getElementById('coachBtnEN').style.color = '#060f1e';
  document.getElementById('coachBtnEN').style.border = 'none';
  document.getElementById('coachBtnHI').style.background = 'transparent';
  document.getElementById('coachBtnHI').style.color = '#8A97B8';
  document.getElementById('coachBtnHI').style.border = '1px solid rgba(255,255,255,0.15)';
}

function closeCoachesOverlay() {
  document.getElementById('coachesOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}


// ============================================================
// STUDENTS OVERLAY — 3 TABS: School | College | Competitive
// News citations: Alpha School, Madras HC, NASSCOM
// ============================================================

const CT_STU = {
  en: {
    tabs: {
      1: {
        heroL1: "You teach your child to study hard.",
        heroL2: "The world is building schools where AI teaches in 2 hours",
        heroL3: "what your child learns in 6 hours. Are you prepared for that?",
        heroSub: "Alpha School (USA) promises students will earn $1 million by graduation — or receive a full tuition refund. Their model: 2 hours of AI learning per day + life skills. India's education system is still running a 6-hour rote learning marathon. GITA builds what neither system teaches: thinking quality.",
        newsCite: {
          source: "Alpha School, USA — 2025",
          quote: "Make $1M by graduation, or receive a full tuition refund. Students learn 2× faster in 2 hours using AI.",
          url: "https://alpha.school"
        },
        newsCite2: {
          source: "Madras High Court, January 2026",
          quote: "Education = Learning throughout the world. But in India, education = admission to medical seat or engineering seat. Parents make children run the terrible rat race.",
          url: "https://www.barandbench.com/news/litigation/parents-in-india-push-children-into-terrible-rat-race-for-medical-engineering-seats-madras-high-court"
        },
        cards: [
          {
            label: "🏫 The Rote Learning Trap",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "Your Child Memorises Answers. The World Needs Thinkers.",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:1rem;">India's School System Builds</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Memorisation skills<br>✗ Exam-passing ability<br>✗ Subject knowledge (facts)<br>✗ Marks-focused pressure<br>✗ One answer for every question</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:1rem;">What the World Now Needs</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Critical questioning ability<br>✓ Problem-solving under uncertainty<br>✓ Systems thinking<br>✓ Decision quality<br>✓ Multiple answers for complex questions</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.06);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
                <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.5rem;">⚖️ Madras High Court — January 2026</div>
                <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.7;font-style:italic;">"Education = Learning throughout the world. But in India, education = admission to medical seat or engineering seat. Parents make children run the terrible rat race."</p>
                <a href="https://www.barandbench.com/news/litigation/parents-in-india-push-children-into-terrible-rat-race-for-medical-engineering-seats-madras-high-court" target="_blank" style="font-size:0.75rem;color:#C9A84C;text-decoration:none;display:block;margin-top:0.5rem;">Read judgment → Bar and Bench</a>
              </div>`
          },
          {
            label: "🤖 AI Is Already in the Classroom",
            labelColor: "#FF7B54",
            border: "rgba(255,100,60,0.2)",
            heading: "AI Teaches 10× Faster. What Will Separate Your Child From Every Other Student?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Alpha School in the USA is already doing it. AI completes core academics in 2 hours. Students spend the rest of the day on life skills, entrepreneurship, and real-world projects. Their students rank in the top 1% nationally. The school promises $1 million by graduation — or a full refund.</p>
              <div style="padding:1.2rem 1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);margin-bottom:1.5rem;">
                <div style="font-size:0.7rem;color:#50C878;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.5rem;">🌍 Alpha School, USA — 2025</div>
                <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.7;font-style:italic;">"Students learn 2× more in 2 hours than peers in a 6-hour school day. Every Alpha class ranks in the top 1% nationally."</p>
                <a href="https://alpha.school" target="_blank" style="font-size:0.75rem;color:#50C878;text-decoration:none;display:block;margin-top:0.5rem;">Visit Alpha School →</a>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">When AI masters content delivery — the only thing that will differentiate students is <strong style="color:#C9A84C">thinking quality</strong>. GITA builds that — starting from school itself.</p>
              </div>`
          },
          {
            label: "💡 GCS + TPO for School Students",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "Build the Cognitive Edge Before the Race Even Starts.",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA's school program builds thinking quality alongside academic study — not instead of it. Students who develop structured thinking in Class 9–12 enter competitive exams, college, and the workforce with an edge that marks, coaching, and degrees cannot replicate.</p>
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Thinking Audit</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Know your cognitive baseline before Class 10 board prep begins. Free. Instant. Actionable.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Junior Program</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8-week structured thinking development. Runs alongside board prep. Builds the cognitive skills that competitive exams increasingly test.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Student GCS Certificate</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">A verifiable cognitive credential to add alongside marks and extracurriculars — for college applications, interviews, and life.</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take the Free School Thinking Audit →</button>`
          },
          {
            label: "💰 Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Built for Student Budgets. Returns for a Lifetime.",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.72rem;color:#50C878;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report<br>Hidden Potential revealed</div>
                </div>
                <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.6rem;">TPO Junior</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹3,999</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit + Certificate<br>8-week TPO Junior Program<br>Merit scholarship available</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ Merit scholarships for top GCS performers &nbsp;·&nbsp; ✦ School MOU pricing available for bulk enrolments &nbsp;·&nbsp; ✦ Hindi + English both available</p>
              </div>`
          }
        ]
      },
      2: {
        heroL1: "You have a degree.",
        heroL2: "So do 10 lakh other graduates this year.",
        heroL3: "The one thing none of you have — a verified thinking quality score. GITA gives you that.",
        heroSub: "NASSCOM reports 80% of Indian graduates are not employable without retraining. The problem is not effort — graduates work hard. The problem is that degrees certify knowledge, not thinking quality. GCS certifies thinking. That is the gap GITA fills.",
        newsCite: {
          source: "NASSCOM India Talent Report",
          quote: "Over 80% of engineering graduates in India are not directly employable — skills gap is cognitive, not technical.",
          url: "https://nasscom.in"
        },
        cards: [
          {
            label: "🎓 The Degree Commodity Problem",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "10 Lakh Graduates. Same Degree. What Makes You Different?",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.8rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">10L+</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Graduates competing for the same jobs every year</div>
                </div>
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">80%</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Not employable without retraining — NASSCOM</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">0</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Degrees that certify thinking quality</div>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Your degree proves you studied. GCS proves you can think. Employers are now testing for the second — and most graduates are not prepared."</p>
              </div>`
          },
          {
            label: "🤖 AI Has Your Degree — Already",
            labelColor: "#FF7B54",
            border: "rgba(255,100,60,0.2)",
            heading: "AI Passed the Exams You Worked For. What Will You Do That AI Cannot?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GPT-4 scores in the top percentiles of law exams, CA exams, and MBA case studies. The knowledge your degree certifies — AI has it. The question is no longer "do you have the knowledge?" The question is "can you think with it in ways AI cannot?"</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI can already do ❌</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Answer exam questions<br>Write assignments and reports<br>Analyse case studies<br>Create presentations<br>Summarise research</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Only you can do ✓</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Think across domains<br>Navigate human relationships<br>Make ethical judgments<br>Lead with empathy<br>Define the right problem</p>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS certification proves you have what AI does not. <strong style="color:#C9A84C">It is the most valuable credential you will add to your degree.</strong></p>
              </div>`
          },
          {
            label: "💡 Hidden Potential + TPO for College Students",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "Your Degree Opens the Door. Thinking Quality Decides How Far You Go.",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit — Know Your Baseline</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Your GCS Score, Hidden Potential, and weakest cognitive dimension — before graduation. Free.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Student Program — 12 Weeks</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Structured thinking development alongside your degree. P1–P6 pillars. AI-augmented thinking module. Measurable GCS improvement.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certificate — LinkedIn-Shareable</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Globally portable cognitive credential. Add to your degree profile. Stand out in placements, interviews, and applications.</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take Free GCS Audit Before Graduation →</button>`
          },
          {
            label: "💰 College Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Affordable. Measurable. Career-Changing.",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Standard</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹2,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit<br>Certificate + Badge</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">TPO Student</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.4rem;">₹5,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Audit + 12-week TPO<br>Before/after GCS</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ Campus Ambassador program — earn while you build your GCS &nbsp;·&nbsp; ✦ Merit scholarships for top scorers &nbsp;·&nbsp; ✦ Group pricing for college hostels and study groups</p>
              </div>`
          }
        ]
      },
      3: {
        heroL1: "You are working harder than anyone you know.",
        heroL2: "Lakhs of students are doing exactly the same thing.",
        heroL3: "Hard work is not the differentiator anymore. Thinking quality is. GITA builds it.",
        heroSub: "NEET has 20 lakh aspirants for 1 lakh seats. JEE has 14 lakh aspirants for 17,000 IIT seats. UPSC has 10 lakh applicants for 1,000 posts. Coaching teaches you what to study. Nobody teaches you how to think under pressure, eliminate wrong options faster, and build the mental stamina that toppers actually have.",
        newsCite: {
          source: "UPSC 2024 Statistics",
          quote: "1 in 1000 applicants clears UPSC. The gap between rank 1 and rank 1000 is not knowledge — it is thinking quality under pressure.",
          url: "https://upsc.gov.in"
        },
        cards: [
          {
            label: "📚 The Hard Work Trap",
            labelColor: "#ff8080",
            border: "rgba(255,80,80,0.2)",
            heading: "Everyone in Your Coaching Centre Is Working as Hard as You. So Why Do Only a Few Clear?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">In every NEET/JEE/UPSC coaching batch, students study 10–14 hours a day. Most have the same materials, the same teachers, the same timetable. Yet only a fraction clear. The difference between those who clear and those who don't is not hours — it is the <strong style="color:#C9A84C">quality of thinking</strong> during those hours.</p>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;line-height:1;">20L</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">NEET aspirants for 1 lakh seats</div>
                </div>
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;line-height:1;">14L</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">JEE aspirants for 17,000 IIT seats</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;line-height:1;">1/1000</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">UPSC success rate — the gap is thinking, not knowledge</div>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Toppers don't study more. They think better — under pressure, with limited time, while eliminating options faster. GITA trains exactly this."</p>
              </div>`
          },
          {
            label: "🧠 What Toppers Actually Have",
            labelColor: "#4A90E2",
            border: "rgba(74,144,226,0.2)",
            heading: "It Is Not IQ. It Is Not Hours. It Is Structured Cognitive Quality.",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Average aspirant's approach</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ More hours = better result<br>✗ Revise everything equally<br>✗ Panic in the exam hall<br>✗ Cannot eliminate options confidently<br>✗ Second-guesses right answers</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Topper's cognitive approach</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Quality of thought per hour<br>✓ Prioritises weak dimensions<br>✓ Calm decision quality under pressure<br>✓ Eliminates options with reasoning<br>✓ Trusts structured thinking</p>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;margin-bottom:1.2rem;">
                <div style="padding:0.8rem 0.3rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);text-align:center;"><div style="font-size:0.7rem;color:#50C878;font-weight:700;margin-bottom:0.2rem;">GM</div><div style="font-size:0.7rem;color:#B8C8E0;">Growth Mindset</div></div>
                <div style="padding:0.8rem 0.3rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);text-align:center;"><div style="font-size:0.7rem;color:#4A90E2;font-weight:700;margin-bottom:0.2rem;">LI</div><div style="font-size:0.7rem;color:#B8C8E0;">Learning Intensity</div></div>
                <div style="padding:0.8rem 0.3rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);text-align:center;"><div style="font-size:0.7rem;color:#7B6CF6;font-weight:700;margin-bottom:0.2rem;">DQ</div><div style="font-size:0.7rem;color:#B8C8E0;">Decision Quality</div></div>
                <div style="padding:0.8rem 0.3rem;background:rgba(255,123,84,0.06);border:1px solid rgba(255,123,84,0.2);text-align:center;"><div style="font-size:0.7rem;color:#FF7B54;font-weight:700;margin-bottom:0.2rem;">RA</div><div style="font-size:0.7rem;color:#B8C8E0;">Risk Appetite</div></div>
                <div style="padding:0.8rem 0.3rem;background:rgba(255,107,157,0.06);border:1px solid rgba(255,107,157,0.2);text-align:center;"><div style="font-size:0.7rem;color:#FF6B9D;font-weight:700;margin-bottom:0.2rem;">SA</div><div style="font-size:0.7rem;color:#B8C8E0;">Self-Awareness</div></div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS measures all 5 dimensions. Your weakest one is the one that costs you marks. <strong style="color:#C9A84C">GITA shows you exactly where — and fixes it.</strong></p>
              </div>`
          },
          {
            label: "🎯 GCS + TPO for Competitive Exam Students",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "Add Smart Thinking to Your Hard Work. That Is What Toppers Did That You Were Never Taught.",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit — Find Your Weak Dimension</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Is it Decision Quality that makes you second-guess? Risk Appetite that makes you skip questions? Know exactly what to fix.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Exam-Track Program</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8–12 week program built for competitive exam aspirants. Decision quality, pressure thinking, and cognitive stamina — specifically for exam halls.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">AI-Assisted Smart Revision</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Use AI the way toppers do — to compress revision time, identify pattern gaps, and practice thinking under pressure. Not just for answers.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">4</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certificate for Interviews</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">UPSC, IAS, SSC, bank interviews test cognitive quality. A GCS certificate is documented proof of the thinking quality interviewers are assessing.</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take Free GCS Audit — Find Your Weak Dimension →</button>`
          },
          {
            label: "💰 Competitive Exam Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Less Than One Month's Coaching Fee. Returns for a Lifetime.",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS Audit<br>Weak dimension identified<br>No commitment</div>
                </div>
                <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.5rem;">TPO Exam Track</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹4,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit + Certificate<br>8-week exam-track TPO<br>AI smart revision module</div>
                </div>
              </div>`
          }
        ]
      },
      3: {
        heroL1: "NEET. JEE. CAT.",
        heroL2: "Millions are studying the same syllabus, same coaching, same hours.",
        heroL3: "The topper's edge is not more knowledge. It is faster, sharper thinking under pressure. GITA builds that.",
        heroSub: "20 lakh NEET aspirants. 14 lakh JEE aspirants. 3 lakh CAT aspirants. Everyone studies hard. The ones who clear think differently — they eliminate options faster, manage cognitive pressure better, and convert knowledge into correct answers more efficiently. GITA's GCS audit identifies exactly where your thinking breaks down in high-pressure situations.",
        cards: [
          {
            label: "📚 The Real Reason Toppers Clear",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "Same Coaching. Same Hours. Same Syllabus. Yet Only a Few Clear. Why?",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">20L</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">NEET aspirants for 1 lakh seats</div>
                </div>
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">14L</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">JEE aspirants for 17,000 IIT seats</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">3L</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">CAT aspirants for ~5,000 IIM seats</div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Most aspirants</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✗ Panic in the exam hall<br>✗ Second-guess right answers<br>✗ Cannot eliminate options fast<br>✗ Mental fatigue after 2 hours<br>✗ Blank out on known topics</p>
                </div>
                <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Toppers actually</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✓ Calm decision quality under pressure<br>✓ Eliminate wrong options with reasoning<br>✓ Allocate time by cognitive load<br>✓ High mental stamina across 3 hours<br>✓ Convert knowledge to marks efficiently</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"Coaching gives you knowledge. GITA gives you the thinking quality to convert that knowledge into top rank."</p>
              </div>`
          },
          {
            label: "🧠 GCS Audit — Find Your Exam Weak Point",
            labelColor: "#4A90E2",
            border: "rgba(74,144,226,0.2)",
            heading: "Your GCS Score Shows Exactly Which Cognitive Dimension Is Costing You Marks.",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Every NEET/JEE/CAT aspirant has a specific cognitive weak point that costs marks. Low Decision Quality = wrong answer selection. Low Risk Appetite = skipping questions you should attempt. Low Self-Awareness = not knowing which topics you actually know. GITA identifies yours — precisely.</p>
              <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;margin-bottom:1.5rem;">
                <div style="padding:0.9rem 0.4rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);text-align:center;"><div style="font-size:0.72rem;color:#50C878;font-weight:700;margin-bottom:0.3rem;">GM</div><div style="font-size:0.72rem;color:#B8C8E0;">Growth Mindset</div><div style="font-size:0.68rem;color:#6A7A90;margin-top:0.2rem;">Bounce back after bad mock</div></div>
                <div style="padding:0.9rem 0.4rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);text-align:center;"><div style="font-size:0.72rem;color:#4A90E2;font-weight:700;margin-bottom:0.3rem;">LI</div><div style="font-size:0.72rem;color:#B8C8E0;">Learning Intensity</div><div style="font-size:0.68rem;color:#6A7A90;margin-top:0.2rem;">Retention quality</div></div>
                <div style="padding:0.9rem 0.4rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);text-align:center;"><div style="font-size:0.72rem;color:#7B6CF6;font-weight:700;margin-bottom:0.3rem;">DQ</div><div style="font-size:0.72rem;color:#B8C8E0;">Decision Quality</div><div style="font-size:0.68rem;color:#6A7A90;margin-top:0.2rem;">Answer selection speed</div></div>
                <div style="padding:0.9rem 0.4rem;background:rgba(255,123,84,0.06);border:1px solid rgba(255,123,84,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF7B54;font-weight:700;margin-bottom:0.3rem;">RA</div><div style="font-size:0.72rem;color:#B8C8E0;">Risk Appetite</div><div style="font-size:0.68rem;color:#6A7A90;margin-top:0.2rem;">Attempt vs skip ratio</div></div>
                <div style="padding:0.9rem 0.4rem;background:rgba(255,107,157,0.06);border:1px solid rgba(255,107,157,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF6B9D;font-weight:700;margin-bottom:0.3rem;">SA</div><div style="font-size:0.72rem;color:#B8C8E0;">Self-Awareness</div><div style="font-size:0.68rem;color:#6A7A90;margin-top:0.2rem;">Know what you know</div></div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take Free GCS Audit → Find Your Exam Weak Dimension</button>`
          },
          {
            label: "🎯 TPO Exam Track — NEET/JEE/CAT",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "8 Weeks. Alongside Your Coaching. Fix the Thinking Gap That Coaching Never Addresses.",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Pressure Decision Training</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Simulated high-pressure decision scenarios. Build the calm, fast, accurate decision quality that separates rank 1 from rank 10,000.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">AI-Assisted Smart Revision</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Use AI to compress revision time by 40%. Identify your pattern gaps. Practice thinking — not just recall.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certificate</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">For IIM/medical college interviews — a documented cognitive credential that proves what your score shows.</p></div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.2rem;">
                <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.4rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">GCS Audit + Weak dimension</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.4rem;">TPO Exam Track</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">₹4,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Full audit + 8-week program + AI module</div>
                </div>
              </div>
              <div style="padding:0.8rem 1rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ 1 hour/day alongside coaching &nbsp;·&nbsp; ✦ Rural area scholarships &nbsp;·&nbsp; ✦ Less than one month coaching fee</p>
              </div>`
          }
        ]
      },
      4: {
        heroL1: "UPSC. SSC. Banking. Railway. State PSC.",
        heroL2: "Crores are preparing. Lakhs give years of their life to it.",
        heroL3: "The ones who clear don't just know more — they think differently. GITA builds that thinking.",
        heroSub: "10 lakh UPSC applicants for 1,000 posts. 3 crore+ SSC applicants every year. Lakhs preparing for IBPS, SBI, Railway, Defence, State PSC. Everyone has the same Laxmikant, same NCERT, same coaching notes. The difference is cognitive — how fast you process, how clearly you reason, how calmly you decide under pressure.",
        cards: [
          {
            label: "🏛️ The Government Job Reality",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "3 Crore SSC Applicants. 50,000 Posts. The Gap Is Not Knowledge — It Is Thinking Quality.",
            content: `
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">The Raw Numbers</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.8;">UPSC: 10L applicants → 1,000 posts<br>SSC CGL: 30L+ applicants → 50,000 posts<br>IBPS PO: 15L applicants → 4,000 posts<br>Railway: 1.2 crore applicants → 35,000 posts<br>State PSC: lakhs per state</p>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;text-transform:uppercase;margin-bottom:0.8rem;">What Actually Separates</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.8;">✓ Reading comprehension speed and depth<br>✓ Reasoning pattern recognition<br>✓ Decision accuracy under time pressure<br>✓ Interview — clarity of thought expression<br>✓ Essay writing — structured thinking on paper</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"The Prelims tests knowledge. The Mains tests thinking. The Interview tests cognitive quality. Most aspirants prepare only for Prelims."</p>
              </div>`
          },
          {
            label: "✍️ Mains + Interview — Where Thinking Quality Decides",
            labelColor: "#4A90E2",
            border: "rgba(74,144,226,0.2)",
            heading: "Everyone Clears Prelims on Hard Work. Mains and Interview Run on Thinking Quality.",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Why Mains fail despite hard work</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✗ Know the facts — cannot structure an answer<br>✗ Write everything they know — not what is asked<br>✗ No multi-dimensional analysis in essays<br>✗ Repeat coaching points — no original thinking<br>✗ Interview — nervous, unclear, reactive</p>
                </div>
                <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What GCS + TPO builds</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✓ Structured answer writing — intro, body, conclusion with thinking<br>✓ Multi-perspective analysis — UPSC loves this<br>✓ Original thought under time pressure<br>✓ Interview — calm, clear, confident reasoning<br>✓ Essay writing — structured argument from GCS framework</p>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">GCS dimensions directly map to UPSC evaluation criteria.</strong> DQ → answer structure. SA → self-awareness in interview. GM → growth perspective in essays.</p>
              </div>`
          },
          {
            label: "🎯 GCS + TPO for Govt Job Aspirants",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Add Thinking Quality to Your Preparation. What Toppers Did That No Coaching Teaches.",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Identify exactly which cognitive dimension is your weakest — the one costing you marks in Reasoning, Essay, and Interview.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Govt Track — Answer Writing + Interview</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8-week program. Structured answer writing using GCS framework. Interview cognitive confidence. AI-assisted essay planning.</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certificate for Interview</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">A documented cognitive credential — for UPSC, IAS, SSC interviews. Proof that your thinking quality meets the standard the board is looking for.</p></div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.2rem;">
                <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.4rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">GCS Audit + Report</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.4rem;">TPO Govt Track</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">₹3,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Full audit + 8-week program + certificate</div>
                </div>
              </div>
              <div style="padding:0.8rem 1rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ Hindi medium fully supported &nbsp;·&nbsp; ✦ Rural aspirant scholarships &nbsp;·&nbsp; ✦ 1 hour/day alongside existing preparation</p>
              </div>`
          }
        ]
      },
      5: {
        heroL1: "You already have a degree.",
        heroL2: "Now you are adding a higher degree.",
        heroL3: "But the real question is — are you building your thinking quality, or just adding another certificate?",
        heroSub: "MD. M.Tech. MBA. LLM. MA. MPhil. PG students are the most qualified students in India — and the ones closest to entering high-stakes professional roles. Yet almost none have been taught to think across domains, under pressure, with the cognitive quality their future roles will demand from day one.",
        cards: [
          {
            label: "🎓 The PG Paradox",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "Most Qualified. Least Prepared for What Actually Comes Next.",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">PG students are 1–2 years away from becoming doctors, engineers, managers, lawyers, or researchers. These are high-stakes roles where every decision affects real lives. Yet their entire education has been about domain depth — never about the breadth of thinking their roles will actually require.</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">What PG builds</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Deep domain specialisation<br>Research methodology<br>Academic credentials<br>Subject expertise</p>
                </div>
                <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What PG roles demand — from Day 1</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Cross-domain decision making<br>High-pressure judgment calls<br>Leadership under uncertainty<br>360° thinking — not tunnel vision</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"You are adding a higher degree. GITA adds the thinking quality that makes that degree perform at its full potential."</p>
              </div>`
          },
          {
            label: "🤖 AI + PG = The Most Powerful Combination",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "PG Gives You Deep Knowledge. GITA + AI Gives You the Cognitive Infrastructure to Use It 10× More Effectively.",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">A PG student with structured thinking and AI fluency will do in their first year of work what takes most professionals 5 years to figure out. Domain depth + GCS thinking quality + AI as a multiplier = the most powerful professional combination entering the workforce.</p>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🎓</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">PG Degree</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">Deep domain knowledge</div>
                </div>
                <div style="padding:1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🧠</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">GCS + TPO</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">360° thinking quality</div>
                </div>
                <div style="padding:1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🤖</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">AI Fluency</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">10× output multiplier</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">PG + GCS + AI</strong> = The professional who enters the workforce already functioning at a 5-year experience level. This is the GITA PG edge.</p>
              </div>`
          },
          {
            label: "💰 PG Student Investment",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Last Investment Before Your Career Begins. Highest Possible Return.",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;margin-bottom:0.3rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS Audit<br>Hidden Potential revealed</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">GCS Certified</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹2,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full Audit + Certificate<br>LinkedIn badge</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.5rem;">TPO Advanced</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.3rem;">₹7,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full audit + 12-week TPO<br>AI module + before/after GCS</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.2rem;">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ Runs alongside PG coursework — 1 hr/day &nbsp;·&nbsp; ✦ CPD-compatible documentation &nbsp;·&nbsp; ✦ Merit scholarships available &nbsp;·&nbsp; ✦ Research scholars special pricing</p>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take Free GCS Audit Before You Graduate →</button>`
          }
        ]
      }
    }
  },
  hi: {
    tabs: {
      1: {
        heroL1: "आप बच्चे को कड़ी मेहनत करना सिखाते हैं।",
        heroL2: "दुनिया ऐसे स्कूल बना रही है जहाँ AI 2 घंटे में वो सिखाता है",
        heroL3: "जो आपका बच्चा 6 घंटे में सीखता है। क्या आप तैयार हैं?",
        heroSub: "Alpha School (USA) promise करता है — graduation तक $1 million कमाएगा बच्चा, या full fees refund। उनका model: 2 घंटे AI learning + life skills। भारत अभी भी 6 घंटे rote learning marathon चला रहा है। GITA वो build करती है जो कोई भी system नहीं सिखाता: thinking quality।",
        cards: [
          {
            label: "🏫 Rote Learning का जाल",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "आपका बच्चा जवाब याद करता है। दुनिया को चाहिए सोचने वाले।",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:1rem;">भारत का School System बनाता है</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Memorisation skills<br>✗ Exam pass करने की ability<br>✗ Subject knowledge (facts)<br>✗ Marks का pressure<br>✗ हर सवाल का एक जवाब</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:1rem;">दुनिया को अब चाहिए</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Critical questioning ability<br>✓ Uncertainty में problem-solving<br>✓ Systems thinking<br>✓ Decision quality<br>✓ Complex questions के multiple answers</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.06);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
                <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.5rem;">⚖️ Madras High Court — January 2026</div>
                <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.7;font-style:italic;">"Education = Learning throughout the world. But in India, education = admission to medical seat or engineering seat. Parents make children run the terrible rat race."</p>
                <a href="https://www.barandbench.com/news/litigation/parents-in-india-push-children-into-terrible-rat-race-for-medical-engineering-seats-madras-high-court" target="_blank" style="font-size:0.75rem;color:#C9A84C;text-decoration:none;display:block;margin-top:0.5rem;">Judgment पढ़ें → Bar and Bench</a>
              </div>`
          },
          {
            label: "🤖 AI Classroom में Already आ चुका है",
            labelColor: "#FF7B54",
            border: "rgba(255,100,60,0.2)",
            heading: "AI 10 गुना तेज़ सिखाता है। आपके बच्चे को दूसरों से अलग क्या बनाएगा?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Alpha School USA में already हो रहा है। AI 2 घंटे में core academics complete करता है। बाकी दिन life skills, entrepreneurship और real-world projects। उनके students nationally top 1% में rank करते हैं। School promise करता है — graduation तक $1 million, या full refund।</p>
              <div style="padding:1.2rem 1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);margin-bottom:1.5rem;">
                <div style="font-size:0.7rem;color:#50C878;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.5rem;">🌍 Alpha School, USA — 2025</div>
                <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.7;font-style:italic;">"Students 2 घंटे में उससे 2 गुना ज़्यादा सीखते हैं जो peers 6-hour school day में सीखते हैं। हर Alpha class nationally top 1% में।"</p>
                <a href="https://alpha.school" target="_blank" style="font-size:0.75rem;color:#50C878;text-decoration:none;display:block;margin-top:0.5rem;">Alpha School visit करें →</a>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">जब AI content delivery master कर ले — students को differentiate करने वाली एकमात्र चीज़ होगी <strong style="color:#C9A84C">thinking quality</strong>। GITA यही build करती है — school से ही।</p>
              </div>`
          },
          {
            label: "💡 School Students के लिए GCS + TPO",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "Race शुरू होने से पहले Cognitive Edge बनाएं।",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Thinking Audit</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Class 10 board prep से पहले cognitive baseline जानें। Free। Instant। Actionable।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Junior Program</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8-week structured thinking development। Board prep के साथ-साथ चलता है। Competitive exams जो cognitive skills increasingly test करते हैं — वो build करता है।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Student GCS Certificate</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Marks और extracurriculars के साथ verifiable cognitive credential — college applications, interviews और life के लिए।</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Free School Thinking Audit लें →</button>`
          },
          {
            label: "💰 Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Student Budget के लिए। Returns Lifetime के लिए।",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report<br>Hidden Potential revealed</div>
                </div>
                <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">TPO Junior</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹3,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit + Certificate<br>8-week TPO Junior<br>Merit scholarship available</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ Top GCS performers के लिए merit scholarships &nbsp;·&nbsp; ✦ School MOU pricing bulk enrolments के लिए &nbsp;·&nbsp; ✦ Hindi + English दोनों available</p>
              </div>`
          }
        ]
      },
      2: {
        heroL1: "आपके पास degree है।",
        heroL2: "इस साल 10 लाख और graduates के पास भी है।",
        heroL3: "जो किसी के पास नहीं — verified thinking quality score। GITA वो देती है।",
        heroSub: "NASSCOM रिपोर्ट: 80% Indian graduates retraining के बिना employable नहीं। Problem effort की नहीं — graduates कड़ी मेहनत करते हैं। Problem यह है कि degrees knowledge certify करती हैं, thinking quality नहीं। GCS thinking certify करता है। यही gap GITA भरती है।",
        cards: [
          {
            label: "🎓 Degree Commodity Problem",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "10 लाख Graduates। एक जैसी Degree। आप अलग क्या हैं?",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.8rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">10L+</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Graduates हर साल same jobs के लिए compete करते हैं</div>
                </div>
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">80%</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Retraining के बिना employable नहीं — NASSCOM</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">0</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">Degrees जो thinking quality certify करती हैं</div>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"आपकी degree prove करती है कि आपने पढ़ा। GCS prove करता है कि आप सोच सकते हैं। Employers अब दूसरा test कर रहे हैं — और ज़्यादातर graduates तैयार नहीं।"</p>
              </div>`
          },
          {
            label: "🤖 AI के पास आपकी Degree Already है",
            labelColor: "#FF7B54",
            border: "rgba(255,100,60,0.2)",
            heading: "AI ने वो Exams Pass कर लिए जिनके लिए आपने मेहनत की। आप क्या करेंगे जो AI नहीं कर सकता?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GPT-4 law exams, CA exams और MBA case studies में top percentile score करता है। आपकी degree जो knowledge certify करती है — वो AI के पास है। सवाल अब यह नहीं "क्या आपके पास knowledge है?" सवाल है "क्या आप उससे वो तरीके से सोच सकते हैं जो AI नहीं कर सकता?"</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">AI already कर सकता है ❌</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Exam questions answer करना<br>Assignments और reports लिखना<br>Case studies analyse करना<br>Presentations बनाना<br>Research summarise करना</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">सिर्फ आप कर सकते हैं ✓</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Domains पार करके सोचना<br>Human relationships navigate करना<br>Ethical judgments लेना<br>Empathy के साथ lead करना<br>सही problem define करना</p>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS certification prove करता है कि आपके पास वो है जो AI के पास नहीं। <strong style="color:#C9A84C">यह सबसे valuable credential है जो आप अपनी degree में add करेंगे।</strong></p>
              </div>`
          },
          {
            label: "💡 College Students के लिए Hidden Potential + TPO",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "Degree दरवाज़ा खोलती है। Thinking Quality तय करती है — आप कितना आगे जाते हैं।",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit — Baseline जानें</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Graduation से पहले GCS Score, Hidden Potential, और weakest cognitive dimension। Free।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Student Program — 12 Weeks</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Degree के साथ structured thinking development। P1–P6 pillars। AI-augmented thinking module। Measurable GCS improvement।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Certificate — LinkedIn-Shareable</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Globally portable cognitive credential। Degree profile में add करें। Placements, interviews और applications में stand out करें।</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Graduation से पहले Free GCS Audit लें →</button>`
          },
          {
            label: "💰 College Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Affordable। Measurable। Career-Changing।",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">Standard</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹2,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit<br>Certificate + Badge</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.5rem;">TPO Student</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.4rem;">₹5,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Audit + 12-week TPO<br>Before/after GCS</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.9rem;color:#D4DFF0;line-height:1.75;">✦ Campus Ambassador program — GCS build करते हुए earn करें &nbsp;·&nbsp; ✦ Top scorers के लिए merit scholarships &nbsp;·&nbsp; ✦ Study groups और hostel के लिए group pricing</p>
              </div>`
          }
        ]
      },
      3: {
        heroL1: "आप उन सब से ज़्यादा मेहनत कर रहे हैं जिन्हें आप जानते हैं।",
        heroL2: "लाखों students ठीक यही कर रहे हैं।",
        heroL3: "Hard work अब differentiator नहीं रहा। Thinking quality है। GITA यही बनाती है।",
        heroSub: "NEET में 1 लाख seats के लिए 20 लाख aspirants। JEE में 17,000 IIT seats के लिए 14 लाख aspirants। UPSC में 1,000 posts के लिए 10 लाख applicants। Coaching सिखाती है क्या पढ़ें। कोई नहीं सिखाता pressure में कैसे सोचें, गलत options तेज़ eliminate करें, और toppers की mental stamina build करें।",
        cards: [
          {
            label: "📚 Hard Work का जाल",
            labelColor: "#ff8080",
            border: "rgba(255,80,80,0.2)",
            heading: "आपके Coaching Centre में हर कोई आप जितनी मेहनत कर रहा है। तो सिर्फ कुछ ही क्यों clear करते हैं?",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">हर NEET/JEE/UPSC coaching batch में students रोज़ 10–14 घंटे पढ़ते हैं। ज़्यादातर के पास same materials, same teachers, same timetable है। फिर भी सिर्फ कुछ ही clear करते हैं। Clear करने वालों और न करने वालों का फर्क घंटों का नहीं — उन घंटों में <strong style="color:#C9A84C">thinking quality</strong> का है।</p>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;line-height:1;">20L</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">NEET aspirants 1 lakh seats के लिए</div>
                </div>
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;line-height:1;">14L</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">JEE aspirants 17,000 IIT seats के लिए</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;line-height:1;">1/1000</div>
                  <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.4rem;">UPSC success rate — gap thinking का है, knowledge का नहीं</div>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Toppers ज़्यादा नहीं पढ़ते। वो बेहतर सोचते हैं — pressure में, कम time में, options faster eliminate करते हुए। GITA exactly यही train करती है।"</p>
              </div>`
          },
          {
            label: "🧠 Toppers के पास Actually क्या होता है",
            labelColor: "#4A90E2",
            border: "rgba(74,144,226,0.2)",
            heading: "IQ नहीं। घंटे नहीं। Structured Cognitive Quality।",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Average aspirant का approach</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ ज़्यादा घंटे = बेहतर result<br>✗ सब कुछ equally revise<br>✗ Exam hall में panic<br>✗ Options confidently eliminate नहीं कर सकता<br>✗ सही answers को second-guess करता है</p>
                </div>
                <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Topper का cognitive approach</div>
                  <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ प्रति घंटे thought quality<br>✓ Weak dimensions prioritize करता है<br>✓ Pressure में calm decision quality<br>✓ Reasoning से options eliminate करता है<br>✓ Structured thinking पर trust करता है</p>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS सभी 5 dimensions measure करता है। आपकी weakest dimension वो है जो marks cost करती है। <strong style="color:#C9A84C">GITA exactly दिखाती है कहाँ — और fix करती है।</strong></p>
              </div>`
          },
          {
            label: "🎯 Competitive Exam Students के लिए GCS + TPO",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "Hard Work में Smart Thinking Add करें। Toppers ने यही किया था जो आपको कभी नहीं सिखाया गया।",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit — Weak Dimension ढूंढें</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">क्या Decision Quality आपको second-guess कराती है? क्या Risk Appetite questions skip कराती है? Exactly क्या fix करना है — जानें।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Exam-Track Program</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8–12 week program competitive exam aspirants के लिए। Decision quality, pressure thinking, cognitive stamina — specifically exam halls के लिए।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">AI-Assisted Smart Revision</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">AI को toppers की तरह use करें — revision time compress, pattern gaps identify, pressure में thinking practice। सिर्फ answers के लिए नहीं।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">4</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Interviews के लिए GCS Certificate</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">UPSC, IAS, SSC, bank interviews cognitive quality test करते हैं। GCS certificate documented proof है — जो interviewers assess करते हैं।</p></div>
                </div>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Free GCS Audit लें — Weak Dimension ढूंढें →</button>`
          },
          {
            label: "💰 Competitive Exam Student Pricing",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "एक महीने की Coaching Fee से कम। Returns Lifetime के लिए।",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;margin-bottom:0.4rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS Audit<br>Weak dimension identified<br>No commitment</div>
                </div>
                <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">TPO Exam Track</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;margin-bottom:0.4rem;">₹4,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit + Certificate<br>8-week exam-track TPO<br>AI smart revision module</div>
                </div>
              </div>
              <div style="padding:0.8rem 1rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ एक महीने की coaching fees से कम &nbsp;·&nbsp; ✦ Existing coaching के साथ 1 hour/day &nbsp;·&nbsp; ✦ Rural area scholarships</p>
              </div>`
          }
        ]
      },
      4: {
        heroL1: "UPSC. SSC. Banking. Railway. State PSC.",
        heroL2: "करोड़ों तैयारी कर रहे हैं। लाखों अपनी ज़िंदगी के साल दे रहे हैं।",
        heroL3: "जो clear करते हैं वो सिर्फ ज़्यादा नहीं जानते — वो अलग तरह से सोचते हैं। GITA वो thinking बनाती है।",
        heroSub: "UPSC में 1,000 posts के लिए 10 लाख applicants। SSC में हर साल 3 करोड़+ applicants। IBPS, SBI, Railway, Defence, State PSC के लिए लाखों। सबके पास same Laxmikant, same NCERT, same coaching notes हैं। फर्क cognitive है — कितनी तेज़ process करते हैं, कितना clearly reason करते हैं, pressure में कितनी calmly decide करते हैं।",
        cards: [
          {
            label: "🏛️ Government Job की Reality",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "3 करोड़ SSC Applicants। 50,000 Posts। Gap Knowledge का नहीं — Thinking Quality का है।",
            content: `
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">असली Numbers</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.8;">UPSC: 10L applicants → 1,000 posts<br>SSC CGL: 30L+ applicants → 50,000 posts<br>IBPS PO: 15L applicants → 4,000 posts<br>Railway: 1.2 करोड़ applicants → 35,000 posts<br>State PSC: लाखों per state</p>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;text-transform:uppercase;margin-bottom:0.8rem;">जो Actually अलग करता है</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.8;">✓ Reading comprehension speed और depth<br>✓ Reasoning pattern recognition<br>✓ Time pressure में decision accuracy<br>✓ Interview — clear thought expression<br>✓ Essay — paper पर structured thinking</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"Prelims knowledge से clear होता है। Mains thinking से। Interview cognitive quality से। ज़्यादातर aspirants सिर्फ Prelims की तैयारी करते हैं।"</p>
              </div>`
          },
          {
            label: "✍️ Mains + Interview — यहाँ Thinking Quality Decide करती है",
            labelColor: "#4A90E2",
            border: "rgba(74,144,226,0.2)",
            heading: "Prelims Hard Work से। Mains और Interview Thinking Quality से।",
            content: `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Hard work के बावजूद Mains fail क्यों</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✗ Facts पता हैं — answer structure नहीं<br>✗ सब कुछ लिखते हैं — पूछा क्या था नहीं<br>✗ Essays में multi-dimensional analysis नहीं<br>✗ Coaching points repeat — original thinking नहीं<br>✗ Interview — nervous, unclear, reactive</p>
                </div>
                <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GCS + TPO क्या बनाता है</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">✓ Structured answer — intro, body, conclusion thinking के साथ<br>✓ Multi-perspective analysis — UPSC यही चाहता है<br>✓ Time pressure में original thought<br>✓ Interview — calm, clear, confident reasoning<br>✓ Essay — GCS framework से structured argument</p>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">GCS dimensions directly UPSC evaluation criteria से map करती हैं।</strong> DQ → answer structure। SA → interview में self-awareness। GM → essays में growth perspective।</p>
              </div>`
          },
          {
            label: "🎯 Govt Job Aspirants के लिए GCS + TPO",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Preparation में Thinking Quality Add करें। Toppers ने यही किया जो कोई Coaching नहीं सिखाती।",
            content: `
              <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.5rem;border:1px solid rgba(201,168,76,0.2);">
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">1</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Free GCS Audit</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">Exactly कौन सी cognitive dimension weakest है — वो identify करें जो Reasoning, Essay और Interview में marks cost कर रही है।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;">2</div>
                  <div><div style="font-size:0.78rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Govt Track — Answer Writing + Interview</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">8-week program। GCS framework से structured answer writing। Interview cognitive confidence। AI-assisted essay planning।</p></div>
                </div>
                <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;">3</div>
                  <div><div style="font-size:0.78rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Interview के लिए GCS Certificate</div><p style="font-size:0.9rem;color:#C8D4EA;line-height:1.6;">UPSC, IAS, SSC interviews के लिए documented cognitive credential। Proof कि आपकी thinking quality वो standard meet करती है जो board देख रहा है।</p></div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.2rem;">
                <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.4rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">GCS Audit + Report</div>
                </div>
                <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.4rem;">TPO Govt Track</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">₹3,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Full audit + 8-week program + certificate</div>
                </div>
              </div>
              <div style="padding:0.8rem 1rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ Hindi medium fully supported &nbsp;·&nbsp; ✦ Rural aspirant scholarships &nbsp;·&nbsp; ✦ Existing preparation के साथ 1 hour/day</p>
              </div>`
          }
        ]
      },
      5: {
        heroL1: "आपके पास already एक degree है।",
        heroL2: "अब आप higher degree add कर रहे हैं।",
        heroL3: "असली सवाल यह है — क्या आप thinking quality build कर रहे हैं, या सिर्फ एक और certificate?",
        heroSub: "MD. M.Tech. MBA. LLM. MA. MPhil। PG students India के सबसे qualified students हैं — और high-stakes professional roles में enter करने के सबसे करीब। फिर भी लगभग किसी को नहीं सिखाया गया कि domains पार करके, pressure में, उस cognitive quality के साथ सोचें जो उनके future roles day one से demand करेंगे।",
        cards: [
          {
            label: "🎓 PG का Paradox",
            labelColor: "#C9A84C",
            border: "rgba(201,168,76,0.25)",
            heading: "सबसे Qualified। आगे जो आने वाला है उसके लिए सबसे कम Prepared।",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">PG students 1–2 साल में doctor, engineer, manager, lawyer या researcher बनने वाले हैं। ये high-stakes roles हैं जहाँ हर decision real lives को affect करता है। फिर भी उनकी पूरी education domain depth के बारे में थी — उस breadth of thinking के बारे में कभी नहीं जो उनके roles actually require करेंगे।</p>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
                <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">PG क्या बनाता है</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Deep domain specialisation<br>Research methodology<br>Academic credentials<br>Subject expertise</p>
                </div>
                <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
                  <div style="font-size:0.82rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">PG roles Day 1 से क्या demand करते हैं</div>
                  <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">Cross-domain decision making<br>High-pressure judgment calls<br>Uncertainty में leadership<br>360° thinking — tunnel vision नहीं</p>
                </div>
              </div>
              <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
                <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"आप higher degree add कर रहे हैं। GITA वो thinking quality add करती है जो उस degree को full potential पर perform कराती है।"</p>
              </div>`
          },
          {
            label: "🤖 AI + PG = सबसे Powerful Combination",
            labelColor: "#7B6CF6",
            border: "rgba(123,108,246,0.2)",
            heading: "PG Deep Knowledge देता है। GITA + AI वो Cognitive Infrastructure देते हैं जो उसे 10 गुना Effective बनाती है।",
            content: `
              <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Structured thinking और AI fluency वाला PG student काम के पहले साल में वो करेगा जिसे ज़्यादातर professionals 5 साल में figure out करते हैं। Domain depth + GCS thinking quality + AI multiplier = workforce में enter करने वाला सबसे powerful professional combination।</p>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🎓</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">PG Degree</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">Deep domain knowledge</div>
                </div>
                <div style="padding:1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🧠</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">GCS + TPO</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">360° thinking quality</div>
                </div>
                <div style="padding:1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:1.5rem;margin-bottom:0.5rem;">🤖</div>
                  <div style="font-size:0.82rem;font-weight:700;color:#C9A84C;margin-bottom:0.3rem;">AI Fluency</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;">10× output multiplier</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
                <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">PG + GCS + AI</strong> = वो professional जो workforce में enter करते ही 5-year experience level पर function करता है। यही GITA PG edge है।</p>
              </div>`
          },
          {
            label: "💰 PG Student Investment",
            labelColor: "#50C878",
            border: "rgba(80,200,120,0.2)",
            heading: "Career शुरू होने से पहले आखिरी Investment। सबसे ज़्यादा Return।",
            content: `
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#50C878;text-transform:uppercase;margin-bottom:0.5rem;">Free</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;margin-bottom:0.3rem;">₹0</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">GCS Audit<br>Hidden Potential revealed</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
                  <div style="font-size:0.7rem;color:#C9A84C;text-transform:uppercase;margin-bottom:0.5rem;">GCS Certified</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">₹2,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full Audit + Certificate<br>LinkedIn badge</div>
                </div>
                <div style="padding:1.5rem 1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
                  <div style="font-size:0.7rem;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.5rem;">TPO Advanced</div>
                  <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;margin-bottom:0.3rem;">₹7,999</div>
                  <div style="font-size:0.82rem;color:#B8C8E0;line-height:1.6;">Full audit + 12-week TPO<br>AI module + before/after GCS</div>
                </div>
              </div>
              <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.2rem;">
                <p style="font-size:0.88rem;color:#D4DFF0;">✦ PG coursework के साथ 1 hr/day &nbsp;·&nbsp; ✦ CPD-compatible documentation &nbsp;·&nbsp; ✦ Merit scholarships &nbsp;·&nbsp; ✦ Research scholars special pricing</p>
              </div>
              <button onclick="openAudit();closeStudentsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Graduate होने से पहले Free GCS Audit लें →</button>`
          }
        ]
      }
    }
  }
};

// ============================================================
// STUDENTS OVERLAY RENDER ENGINE
// ============================================================
let stuLang = 'en';
let stuTab  = 1;

function renderStudentsOverlay() {
  const tabData = CT_STU[stuLang].tabs[stuTab];

  document.getElementById('stu-hero').innerHTML = `
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.8rem,4.5vw,3rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${tabData.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.8rem,4.5vw,3rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${tabData.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.8rem,4.5vw,3rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${tabData.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.5rem;"></div>
    <p style="font-size:1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${tabData.heroSub}</p>`;

  document.getElementById('stu-cards').innerHTML = tabData.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.2rem 2.5rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.4rem,3vw,2rem);font-weight:300;color:#fff;line-height:1.4;margin-bottom:1.5rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('');
}

function setStuLang(lang) {
  stuLang = lang;
  ['EN','HI'].forEach(l => {
    const btn = document.getElementById('stuBtn'+l);
    if(!btn) return;
    btn.style.background = l===lang.toUpperCase() ? '#C9A84C' : 'transparent';
    btn.style.color      = l===lang.toUpperCase() ? '#060f1e' : '#8A97B8';
    btn.style.border     = l===lang.toUpperCase() ? 'none' : '1px solid rgba(255,255,255,0.15)';
  });
  renderStudentsOverlay();
  document.getElementById('studentsOverlay').scrollTop = 0;
}

function setStuTab(tab) {
  stuTab = tab;
  [1,2,3,4,5].forEach(t => {
    const btn = document.getElementById('stuTab'+t);
    if(!btn) return;
    btn.style.background = t===tab ? '#C9A84C' : 'transparent';
    btn.style.color      = t===tab ? '#060f1e' : '#8A97B8';
  });
  renderStudentsOverlay();
  document.getElementById('studentsOverlay').scrollTop = 0;
}

function openStudentsOverlay() {
  stuLang = 'en';
  stuTab  = 1;
  renderStudentsOverlay();
  const ov = document.getElementById('studentsOverlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  // Reset tab buttons
  [1,2,3,4,5].forEach(t => {
    const b = document.getElementById('stuTab'+t);
    if(b) { b.style.background='transparent'; b.style.color='#8A97B8'; }
  });
  setStuTab(1);
  document.getElementById('stuBtnEN').style.background = '#C9A84C';
  document.getElementById('stuBtnEN').style.color = '#060f1e';
  document.getElementById('stuBtnEN').style.border = 'none';
  document.getElementById('stuBtnHI').style.background = 'transparent';
  document.getElementById('stuBtnHI').style.color = '#8A97B8';
  document.getElementById('stuBtnHI').style.border = '1px solid rgba(255,255,255,0.15)';
}

function closeStudentsOverlay() {
  document.getElementById('studentsOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}


// ============================================================
// PROFESSIONALS & EXECUTIVES OVERLAY — BILINGUAL (CT_IND_PROF)
// Context: नौकरीपेशा (salaried) + Self-employed
// ============================================================
const CT_IND_PROF = {
  en: {
    heroL1: "You chose one track.",
    heroL2: "You gave it 10, 15, 20 years.",
    heroL3: "You had the capacity for five more. GITA shows you what remained unused — and builds it.",
    heroSub: "Most salaried professionals and self-employed individuals live at 30–40% of their actual cognitive capacity. Not because they lack intelligence — but because no one ever measured, structured, or developed their thinking quality.",
    cards: [
      {
        label: "🔍 The Single-Track Trap",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "One Job. One Skill. One Income. — While You Had the Capacity for Much More.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">The Single-Track Life</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ One job title for 15 years<br>✗ One income source<br>✗ Same decisions, same results<br>✗ Growing older, not growing wider<br>✗ Waiting for a promotion that never comes</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">What Was Always Possible</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Multiple income streams from same expertise<br>✓ Side projects that compound<br>✓ Leadership roles that recognise thinking<br>✓ Decisions made faster, with less stress<br>✓ Life designed — not just lived</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"The problem was never time or opportunity. It was the quality of thinking that could see, evaluate, and act on them."</p>
          </div>`
      },
      {
        label: "🌟 Wall of Unlimited Thinkers",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "They All Started with One Degree. Thinking Opened Everything Else.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">Every person below started exactly where you are — with a professional credential, a defined track, and the world's expectation that they stay on it. They didn't. Not because they had more degrees — but because their thinking had no ceiling.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT Engineer → World Economist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Raghuram Rajan</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Delhi → IIM → MIT PhD → RBI Governor → University of Chicago Professor. The degree gave him tools. Thinking made him a global voice on economics, democracy, and society.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT → IAS → Singer</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Kashish Mittal</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Bombay → IAS officer → left to pursue music full-time. India's most talked-about career pivot. Degrees gave him options. Thinking gave him the courage to choose joy over convention.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 CA → YouTuber/Speaker</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Rahul Malodia</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Qualified CA → India's most-watched business educator on YouTube. Millions follow him not for CA knowledge — but for the thinking frameworks he teaches. He left the track and built a highway.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → President of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">APJ Abdul Kalam</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Aerospace engineer → missile scientist → DRDO chief → President of India. Engineering gave him precision. Thinking gave him vision. He is remembered not as a scientist — but as the man who dared India to dream.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → Author → Philanthropist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Sudha Murthy</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">First female engineer at TATA Motors → co-founded Infosys → bestselling author → Chairperson Infosys Foundation → Rajya Sabha MP. One degree. Five identities. Unlimited thinking.</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 No Professional Degree → PM of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">Narendra Modi</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">No IIT. No IIM. No professional degree. Prime Minister of 1.4 billion people. The most powerful evidence that thinking quality — not credential quality — determines how far you go.</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"None of them had unlimited degrees.<br>All of them had unlimited thinking.<br><strong style='color:#C9A84C'>That is what GITA builds and certifies.</strong>"</p>
          </div>`
      },
      {
        label: "⏱️ The Real Time Problem",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "You Don't Have a Time Problem. You Have a Thinking Structure Problem.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Every professional says they don't have time. But the most successful people have the same 24 hours. The difference is not time management — it is <strong style="color:#C9A84C">thinking quality</strong>. Structured thinking compresses decision time, eliminates rework, and multiplies output without adding hours.</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">60%</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Time wasted on decisions that structured thinking resolves in minutes</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#FFA500;font-weight:700;line-height:1;">3x</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Output increase when thinking quality improves — same hours, different results</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">12 Wks</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Time to measurable GCS improvement through TPO program</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GITA + AI-assisted structured thinking = <strong style="color:#C9A84C">same 24 hours, fundamentally different outcomes.</strong></p>
          </div>`
      },
      {
        label: "🤖 AI Is Your Multiplier — If Your Thinking Is Ready",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "AI Does the Work. Thinking Quality Decides What Work Gets Done.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">The professional who uses AI with structured thinking will do in 2 hours what previously took 2 days. But AI amplifies thinking — it does not replace it. Poor thinking + AI = poor outcomes faster. Strong thinking + AI = exponential output.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Without structured thinking 🤖</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Uses AI to do more of the same<br>Faster output — same ceiling<br>Dependent on AI, not directing it<br>Cannot evaluate AI output quality<br>Replaced by someone who can think</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">With GCS + TPO thinking 🧠</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Directs AI with precision<br>Multiple streams from one expertise<br>Evaluates, filters, improves AI output<br>Solves problems AI cannot define<br>Becomes irreplaceable — a thinking leader</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">GCS + AI = The most powerful professional combination of the next decade.</strong> GITA builds the GCS half.</p>
          </div>`
      },
      {
        label: "💡 Your Hidden Potential — Measured",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "You Are Running on 30–40% of Your Actual Cognitive Capacity. Here Is the Proof.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA's Thinking Audit measures two things simultaneously — your <strong style="color:#C9A84C">Reality Score</strong> (what your life actually shows) and your <strong style="color:#C9A84C">Perception Score</strong> (how you see yourself). The gap between the two is your Hidden Potential — the cognitive capacity you have but are not using.</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#7B6CF6;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">Reality Score</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;">What Is</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Your life as it actually is today</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#C9A84C;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">Hidden Potential</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">The Gap</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Unused capacity — visible, measurable</div>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#50C878;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">GCS Score</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">0–1000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Standardised cognitive quality — proven</div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Most professionals are not underperforming. They are under-thinking — and they never knew it because no one ever measured it."</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;">
            <div style="padding:0.8rem 0.4rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);text-align:center;"><div style="font-size:0.72rem;color:#50C878;font-weight:700;margin-bottom:0.2rem;">GM</div><div style="font-size:0.75rem;color:#B8C8E0;">Growth Mindset</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);text-align:center;"><div style="font-size:0.72rem;color:#4A90E2;font-weight:700;margin-bottom:0.2rem;">LI</div><div style="font-size:0.75rem;color:#B8C8E0;">Learning Intensity</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);text-align:center;"><div style="font-size:0.72rem;color:#7B6CF6;font-weight:700;margin-bottom:0.2rem;">DQ</div><div style="font-size:0.75rem;color:#B8C8E0;">Decision Quality</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(255,123,84,0.06);border:1px solid rgba(255,123,84,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF7B54;font-weight:700;margin-bottom:0.2rem;">RA</div><div style="font-size:0.75rem;color:#B8C8E0;">Risk Appetite</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(255,107,157,0.06);border:1px solid rgba(255,107,157,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF6B9D;font-weight:700;margin-bottom:0.2rem;">SA</div><div style="font-size:0.75rem;color:#B8C8E0;">Self-Awareness</div></div>
          </div>`
      },
      {
        label: "📈 The Thinking Audit — Your Starting Point",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "20 Minutes. Free. The Most Honest Assessment You Will Ever Take.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA's Free Thinking Audit is not a personality test. It is a structured cognitive measurement — cross-validated against your real-life income, savings, learning habits, and risk behaviour. It reveals your actual thinking quality — not how you want to see yourself.</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">20-Question Assessment</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Cross-validated across 5 cognitive dimensions. Measures thinking — not knowledge. Takes 15–20 minutes.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Instant GCS Report</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Your GCS Score (0–1000), Reality vs Perception gap, Hidden Potential percentage, and your weakest cognitive dimension.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">3</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Band Revealed</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Dormant → Awakening → Developing → Capable → Advanced → Exceptional. Where are you — honestly?</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#50C878;font-weight:700;">4</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Personalised TPO Path</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Based on your results — a specific 12-week TPO development path designed for your weakest dimensions and your professional context.</p></div>
            </div>
          </div>
          <button onclick="openAudit();closeProfessionalsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Take the Free Thinking Audit Now →</button>`
      },
      {
        label: "🧭 TPO — Thinking Process Optimization",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "The Only Structured Program That Develops Your Thinking — Not Just Your Skills.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">Skills courses teach you what to do. TPO changes how you think — which changes everything you do. It is a 12-week structured cognitive development program built around your specific GCS profile. Not generic. Not motivational. Measurable.</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Purpose Clarity</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Define what you actually want — not what you settled for. Build a thinking framework for life decisions, not just work ones.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Problem Diagnosis</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Root cause thinking. Stop solving surface problems. Identify the real bottleneck — in your career, income, and relationships.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P3</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Decision Architecture</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Build a personal decision framework. Make high-stakes decisions faster, with less regret, and more consistency.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P4</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Opportunity Recognition</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Train the mind to see what others miss. Multiple income streams, career pivots, and growth levers — all start with thinking that can recognise them.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P5</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Execution Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Convert thinking into action. Remove the paralysis between knowing and doing — the gap where most professionals live permanently.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">P6</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">AI-Augmented Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Use AI as a thinking multiplier — not a crutch. Prompt with precision, evaluate output with judgment, and direct AI toward outcomes no one else can define.</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">12</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Weeks to measurable GCS improvement</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">6</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Pillars of structured thinking development</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Certified output — before and after score</div>
            </div>
          </div>`
      },
      {
        label: "💰 Investment",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "The Most Valuable Investment You Will Ever Make Is in Your Own Thinking.",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.72rem;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Free</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹0</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report<br>Hidden Potential revealed<br>No commitment needed</div>
            </div>
            <div style="padding:1.8rem 1.2rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Standard</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹2,999</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit<br>7-dimension deep report<br>Official GCS Certificate<br>LinkedIn badge</div>
            </div>
            <div style="padding:1.8rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.72rem;color:#7B6CF6;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">TPO Program</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹7,999</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit included<br>12-week TPO program<br>Before + after GCS score<br>AI-augmented thinking module</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ Merit scholarships available for high performers &nbsp;·&nbsp; ✦ EMI available &nbsp;·&nbsp; ✦ Corporate reimbursement documentation provided</p>
          </div>
          <button onclick="openAudit();closeProfessionalsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Start Free — Take the Thinking Audit →</button>`
      }
    ]
  },
  hi: {
    heroL1: "आपने एक track चुना।",
    heroL2: "उसे 10, 15, 20 साल दे दिए।",
    heroL3: "आपके अंदर पाँच और tracks की क्षमता थी। GITA वो दिखाती है — और बनाती है।",
    heroSub: "ज़्यादातर नौकरीपेशा और self-employed लोग अपनी असली cognitive capacity के 30–40% पर जी रहे हैं। Intelligence की कमी से नहीं — बल्कि इसलिए कि किसी ने उनकी thinking quality कभी measure, structure या develop नहीं की।",
    cards: [
      {
        label: "🔍 Single-Track का जाल",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "एक काम। एक Skill। एक Income। — जबकि आपके अंदर बहुत कुछ और था।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">Single-Track ज़िंदगी</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ 15 साल एक ही job title<br>✗ एक ही income source<br>✗ वही decisions, वही results<br>✗ उम्र बढ़ रही है, growth नहीं<br>✗ Promotion का इंतज़ार जो आता नहीं</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:1rem;">जो हमेशा Possible था</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ एक expertise से multiple income streams<br>✓ Side projects जो compound करते हैं<br>✓ Leadership roles जो thinking को पहचानते हैं<br>✓ तेज़ decisions, कम stress<br>✓ ज़िंदगी design की — सिर्फ जी नहीं</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Problem कभी time या opportunity की नहीं थी। Problem उस thinking quality की थी जो उन्हें देख, evaluate और act कर पाती।"</p>
          </div>`
      },
      {
        label: "🌟 Unlimited Thinkers की दीवार",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "इन सबने एक Degree से शुरू किया। Thinking ने बाकी सब खोला।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">नीचे हर इंसान ने ठीक वहीं से शुरू किया जहाँ आप हैं — एक professional credential, एक defined track, और दुनिया की यह expectation कि वो उसी पर रहें। वो नहीं रुके। इसलिए नहीं कि उनके पास ज़्यादा degrees थीं — बल्कि इसलिए कि उनकी thinking की कोई ceiling नहीं थी।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT Engineer → World Economist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">रघुराम राजन</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Delhi → IIM → MIT PhD → RBI Governor → University of Chicago Professor। Degree ने tools दिए। Thinking ने उन्हें economics, democracy और society पर global voice बनाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 IIT → IAS → Singer</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">काशिश मित्तल</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">IIT Bombay → IAS officer → music के लिए छोड़ा। India का सबसे चर्चित career pivot। Degrees ने options दिए। Thinking ने convention के बजाय joy चुनने का साहस दिया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 CA → YouTuber/Speaker</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">राहुल मालोदिया</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Qualified CA → India के सबसे ज़्यादा देखे जाने वाले business educator on YouTube। लाखों उन्हें CA knowledge के लिए नहीं — thinking frameworks के लिए follow करते हैं। Track छोड़ा और highway बनाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → President of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">APJ अब्दुल कलाम</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Aerospace engineer → missile scientist → DRDO chief → President of India। Engineering ने precision दी। Thinking ने vision दिया। वो scientist के रूप में नहीं — बल्कि उस इंसान के रूप में याद किए जाते हैं जिसने India को सपने देखना सिखाया।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 Engineer → Author → Philanthropist</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">सुधा मूर्ति</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">TATA Motors की पहली महिला engineer → Infosys co-founded → bestselling author → Infosys Foundation Chairperson → Rajya Sabha MP। एक degree। पाँच identities। Unlimited thinking।</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);">
              <div style="font-size:0.7rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.6rem;">🎓 कोई Professional Degree नहीं → PM of India</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.1rem;color:#fff;font-weight:600;margin-bottom:0.4rem;">नरेंद्र मोदी</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">कोई IIT नहीं। कोई IIM नहीं। कोई professional degree नहीं। 140 करोड़ लोगों के Prime Minister। सबसे powerful evidence कि thinking quality — credential quality नहीं — तय करती है आप कितना आगे जाएंगे।</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.8;font-style:italic;">"इनमें से किसी के पास unlimited degrees नहीं थीं।<br>सबके पास unlimited thinking थी।<br><strong style='color:#C9A84C'>यही GITA build और certify करती है।</strong>"</p>
          </div>`
      },
      {
        label: "⏱️ असली Time Problem",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "आपके पास Time की कमी नहीं है। Thinking Structure की कमी है।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">हर professional कहता है — time नहीं है। लेकिन दुनिया के सबसे successful लोगों के पास भी वही 24 घंटे हैं। फर्क time management का नहीं — <strong style="color:#C9A84C">thinking quality</strong> का है। Structured thinking decision time compress करती है, rework खत्म करती है, और output multiply करती है — बिना extra घंटे लगाए।</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">60%</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Time जो structured thinking से minutes में resolve होता है</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#FFA500;font-weight:700;line-height:1;">3x</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Output increase जब thinking quality improve होती है — same hours, different results</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">12 हफ्ते</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">TPO program से measurable GCS improvement</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GITA + AI-assisted structured thinking = <strong style="color:#C9A84C">वही 24 घंटे, fundamentally अलग outcomes।</strong></p>
          </div>`
      },
      {
        label: "🤖 AI आपका Multiplier है — अगर Thinking Ready है",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "AI काम करता है। Thinking Quality तय करती है — कौन सा काम।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Structured thinking के साथ AI use करने वाला professional 2 घंटे में वो करेगा जो पहले 2 दिन लगते थे। लेकिन AI thinking को amplify करता है — replace नहीं। Poor thinking + AI = poor outcomes तेज़ी से। Strong thinking + AI = exponential output।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Structured thinking के बिना 🤖</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">AI से वही काम तेज़ करता है<br>Faster output — same ceiling<br>AI पर dependent, direct नहीं करता<br>AI output quality evaluate नहीं कर सकता<br>किसी ऐसे से replace होता है जो सोच सकता है</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GCS + TPO thinking के साथ 🧠</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">AI को precision से direct करता है<br>एक expertise से multiple streams<br>AI output evaluate, filter, improve करता है<br>वो problems solve करता है जो AI define नहीं कर सकता<br>Irreplaceable बन जाता है — thinking leader</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">GCS + AI = अगले दशक का सबसे powerful professional combination।</strong> GITA GCS वाला हिस्सा बनाती है।</p>
          </div>`
      },
      {
        label: "💡 आपकी Hidden Potential — Measured",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "आप अपनी असली Cognitive Capacity के 30–40% पर चल रहे हैं। यह रहा Proof।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA का Thinking Audit एक साथ दो चीज़ें measure करता है — आपका <strong style="color:#C9A84C">Reality Score</strong> (आपकी ज़िंदगी actually क्या दिखाती है) और <strong style="color:#C9A84C">Perception Score</strong> (आप खुद को कैसे देखते हैं)। दोनों के बीच का gap आपकी Hidden Potential है — वो cognitive capacity जो आपके पास है लेकिन use नहीं हो रही।</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#7B6CF6;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">Reality Score</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;">जो है</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">आपकी ज़िंदगी आज actually कहाँ है</div>
            </div>
            <div style="padding:1.3rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#C9A84C;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">Hidden Potential</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">Gap</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Unused capacity — visible, measurable</div>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#50C878;font-weight:700;text-transform:uppercase;margin-bottom:0.5rem;">GCS Score</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">0–1000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Standardised cognitive quality — proven</div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"ज़्यादातर professionals underperform नहीं कर रहे। वो under-think कर रहे हैं — और उन्हें पता नहीं था क्योंकि किसी ने कभी measure नहीं किया।"</p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;">
            <div style="padding:0.8rem 0.4rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);text-align:center;"><div style="font-size:0.72rem;color:#50C878;font-weight:700;margin-bottom:0.2rem;">GM</div><div style="font-size:0.75rem;color:#B8C8E0;">Growth Mindset</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(74,144,226,0.06);border:1px solid rgba(74,144,226,0.2);text-align:center;"><div style="font-size:0.72rem;color:#4A90E2;font-weight:700;margin-bottom:0.2rem;">LI</div><div style="font-size:0.75rem;color:#B8C8E0;">Learning Intensity</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(123,108,246,0.06);border:1px solid rgba(123,108,246,0.2);text-align:center;"><div style="font-size:0.72rem;color:#7B6CF6;font-weight:700;margin-bottom:0.2rem;">DQ</div><div style="font-size:0.75rem;color:#B8C8E0;">Decision Quality</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(255,123,84,0.06);border:1px solid rgba(255,123,84,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF7B54;font-weight:700;margin-bottom:0.2rem;">RA</div><div style="font-size:0.75rem;color:#B8C8E0;">Risk Appetite</div></div>
            <div style="padding:0.8rem 0.4rem;background:rgba(255,107,157,0.06);border:1px solid rgba(255,107,157,0.2);text-align:center;"><div style="font-size:0.72rem;color:#FF6B9D;font-weight:700;margin-bottom:0.2rem;">SA</div><div style="font-size:0.75rem;color:#B8C8E0;">Self-Awareness</div></div>
          </div>`
      },
      {
        label: "📈 Thinking Audit — शुरुआत यहाँ से",
        labelColor: "#50C878",
        border: "rgba(80,200,120,0.2)",
        heading: "20 मिनट। Free। सबसे ईमानदार Assessment जो आप कभी लेंगे।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GITA का Free Thinking Audit personality test नहीं है। यह structured cognitive measurement है — आपकी real-life income, savings, learning habits और risk behaviour के साथ cross-validated। यह आपकी actual thinking quality reveal करता है — वैसे नहीं जैसा आप खुद को देखना चाहते हैं।</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">20 सवालों का Assessment</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">5 cognitive dimensions में cross-validated। Thinking measure करता है — knowledge नहीं। 15–20 मिनट।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Instant GCS Report</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">GCS Score (0–1000), Reality vs Perception gap, Hidden Potential percentage, और आपकी weakest cognitive dimension।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#C9A84C;font-weight:700;">3</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Band Revealed</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Dormant → Awakening → Developing → Capable → Advanced → Exceptional। आप actually कहाँ हैं — ईमानदारी से?</p></div>
            </div>
            <div style="display:grid;grid-template-columns:44px 1fr;gap:1rem;padding:1.1rem 1.5rem;background:rgba(80,200,120,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;color:#50C878;font-weight:700;">4</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.3rem;">Personalised TPO Path</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">आपके results के आधार पर — आपकी weakest dimensions और professional context के लिए designed specific 12-week TPO development path।</p></div>
            </div>
          </div>
          <button onclick="openAudit();closeProfessionalsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">अभी Free Thinking Audit लें →</button>`
      },
      {
        label: "🧭 TPO — Thinking Process Optimization",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "एकमात्र Structured Program जो आपकी Thinking Develop करता है — सिर्फ Skills नहीं।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">Skills courses सिखाते हैं क्या करें। TPO बदलता है कैसे सोचें — जो बदलता है सब कुछ जो आप करते हैं। यह 12-week structured cognitive development program है जो आपके specific GCS profile के आसपास बना है। Generic नहीं। Motivational नहीं। Measurable।</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P1</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Purpose Clarity</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Define करें आप actually क्या चाहते हैं — वो नहीं जिसपर settle कर लिया। Life decisions के लिए thinking framework बनाएं।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P2</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Problem Diagnosis</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Root cause thinking। Surface problems solve करना बंद करें। Career, income और relationships में असली bottleneck identify करें।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P3</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Decision Architecture</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Personal decision framework बनाएं। High-stakes decisions तेज़ लें, कम पछतावे के साथ, और ज़्यादा consistency के साथ।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P4</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Opportunity Recognition</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">वो देखना सीखें जो दूसरे miss करते हैं। Multiple income streams, career pivots, growth levers — सब उस thinking से शुरू होते हैं जो उन्हें पहचान सके।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.08);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">P5</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">Execution Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Thinking को action में convert करें। Knowing और doing के बीच का paralysis हटाएं — वो gap जहाँ ज़्यादातर professionals permanently रहते हैं।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.2rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">P6</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">AI-Augmented Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">AI को thinking multiplier की तरह use करें — crutch की तरह नहीं। Precision से prompt करें, judgment से output evaluate करें, और AI को उन outcomes की तरफ direct करें जो कोई और define नहीं कर सकता।</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">12</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">हफ्ते में measurable GCS improvement</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">6</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Pillars of structured thinking development</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.85rem;color:#B8C8E0;margin-top:0.3rem;">Certified output — before और after score</div>
            </div>
          </div>`
      },
      {
        label: "💰 Investment",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "खुद की Thinking में Investment — सबसे ज़्यादा Return देने वाला Investment।",
        content: `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.72rem;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Free</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹0</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Free Thinking Audit<br>GCS Score + Report<br>Hidden Potential revealed<br>कोई commitment नहीं</div>
            </div>
            <div style="padding:1.8rem 1.2rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Standard</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹2,999</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit<br>7-dimension deep report<br>Official GCS Certificate<br>LinkedIn badge</div>
            </div>
            <div style="padding:1.8rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.08);text-align:center;">
              <div style="font-size:0.72rem;color:#7B6CF6;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">TPO Program</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#7B6CF6;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹7,999</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full GCS Audit included<br>12-week TPO program<br>Before + after GCS score<br>AI-augmented thinking module</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ High performers के लिए merit scholarships available &nbsp;·&nbsp; ✦ EMI available &nbsp;·&nbsp; ✦ Corporate reimbursement documentation provided</p>
          </div>
          <button onclick="openAudit();closeProfessionalsOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Free से शुरू करें — Thinking Audit लें →</button>`
      }
    ]
  }
};

// ============================================================
// PROFESSIONALS OVERLAY RENDER ENGINE
// ============================================================
let indProfLang = 'en';

function renderProfessionalsOverlay() {
  const t = CT_IND_PROF[indProfLang];
  document.getElementById('ind-prof-hero').innerHTML = `
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${t.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${t.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${t.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.8rem;"></div>
    <p style="font-size:1.1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${t.heroSub}</p>`;
  document.getElementById('ind-prof-cards').innerHTML = t.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.4rem 2.8rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2.1rem);font-weight:300;color:#fff;line-height:1.4;margin-bottom:1.6rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('');
}

function setIndProfLang(lang) {
  indProfLang = lang;
  ['EN','HI'].forEach(l => {
    const btn = document.getElementById('indProfBtn'+l);
    if(!btn) return;
    const active = l === lang.toUpperCase();
    btn.style.background = active ? '#C9A84C' : 'transparent';
    btn.style.color      = active ? '#060f1e' : '#8A97B8';
    btn.style.border     = active ? 'none' : '1px solid rgba(255,255,255,0.15)';
  });
  renderProfessionalsOverlay();
  document.getElementById('professionalsOverlay').scrollTop = 0;
}

function openProfessionalsOverlay() {
  indProfLang = 'en';
  renderProfessionalsOverlay();
  const ov = document.getElementById('professionalsOverlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  document.getElementById('indProfBtnEN').style.background = '#C9A84C';
  document.getElementById('indProfBtnEN').style.color = '#060f1e';
  document.getElementById('indProfBtnEN').style.border = 'none';
  document.getElementById('indProfBtnHI').style.background = 'transparent';
  document.getElementById('indProfBtnHI').style.color = '#8A97B8';
  document.getElementById('indProfBtnHI').style.border = '1px solid rgba(255,255,255,0.15)';
}

function closeProfessionalsOverlay() {
  document.getElementById('professionalsOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}


// ============================================================
// PROFESSIONAL COLLEGES OVERLAY — BILINGUAL CONTENT (CT_PROF)
// ============================================================
const CT_PROF = {
  en: {
    heroL1: "AI can replicate your expertise.",
    heroL2: "What it cannot replicate —",
    heroL3: "is 360° human thinking. GITA builds and certifies exactly that.",
    heroSub: "MBA, Law, Medical, CA — every professional degree builds a tunnel. Deep domain expertise. Zero cognitive breadth. GITA breaks that tunnel — and builds the thinking quality that makes professionals irreplaceable.",
    cards: [
      {
        label: "👔 The Professional Tunnel",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "The More Expert You Become — The Narrower You Think.",
        content: `
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">📊</div>
              <div style="font-size:0.82rem;font-weight:700;color:#4A90E2;margin-bottom:0.4rem;">MBA</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">Thinks in business frameworks only</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">⚖️</div>
              <div style="font-size:0.82rem;font-weight:700;color:#7B6CF6;margin-bottom:0.4rem;">Law</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">Thinks in precedents only</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">🏥</div>
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;margin-bottom:0.4rem;">Medical</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">Thinks in clinical protocols only</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(255,165,0,0.05);border:1px solid rgba(255,165,0,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">📋</div>
              <div style="font-size:0.82rem;font-weight:700;color:#FFA500;margin-bottom:0.4rem;">CA</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">Thinks in compliance only</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"The best decisions in the world are made by people who can think across ALL these frameworks simultaneously. Professional education teaches one. GITA builds all."</p>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">360° thinking is not a soft skill. It is the <strong style="color:#C9A84C">cognitive operating system</strong> that determines whether a professional stays an expert or becomes a leader.</p>
          </div>`
      },
      {
        label: "🤖 AI Is Already Inside Your Domain",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "AI Passed the Bar Exam. Diagnosed Cancer. Passed CA Finals. What Remains?",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GPT-4 scored in the top 10% of bar exam takers. AI diagnosed diabetic retinopathy better than ophthalmologists in controlled studies. AI passed CA intermediate exams. The domain expertise your degree certifies — AI already has it.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">AI does this today 🤖</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Contract drafting and review (Law)<br>✗ Financial modelling and audit (CA)<br>✗ Differential diagnosis (Medical)<br>✗ Market analysis and strategy (MBA)<br>✗ Compliance checking and filing</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">Only humans can do this 🧠</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Navigate ethical dilemmas with judgment<br>✓ Read human context and emotion<br>✓ Think across domain boundaries<br>✓ Lead through uncertainty and conflict<br>✓ Build trust with clients and teams</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">The professional who survives the AI era is not the most knowledgeable. It is the one with <strong style="color:#C9A84C">superior thinking quality</strong> — the only thing AI cannot replicate.</p>
          </div>`
      },
      {
        label: "📉 The Leadership Ceiling",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "Every Professional Hits a Wall. The Wall Is Always Cognitive.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Technical excellence gets professionals to mid-career. After that — promotions, partnerships, leadership roles — these are decided entirely by thinking quality. Most professionals stall at exactly this point. Not for lack of expertise. For lack of cognitive breadth.</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">5 Yrs</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Technical skills peak — then plateau</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#FFA500;font-weight:700;line-height:1;">10 Yrs</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Leadership roles demand thinking quality — not expertise</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">The credential that proves leadership-grade thinking</div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GITA identifies the cognitive ceiling — and systematically breaks it."</p>
          </div>`
      },
      {
        label: "📋 CPD + Accreditation Compliance",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "TPO Advanced Qualifies as CPD. Compliance and Cognitive Growth — Simultaneously.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Continuing Professional Development is mandatory across MBA institutions, Bar Council, Medical Council, and ICAI. Most institutions fulfill this with generic workshops that check a box. GITA TPO Advanced fulfills CPD hours — and actually upgrades thinking quality.</p>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem 0.8rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">MBA / B-Schools</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">AICTE PG outcome documentation + leadership competency</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#7B6CF6;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">Law</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">Bar Council CPD credits + judicial reasoning development</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#50C878;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">Medical</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">NMC CME credits + clinical decision quality</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(255,165,0,0.05);border:1px solid rgba(255,165,0,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#FFA500;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">CA / CMA</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">ICAI CPE hours + strategic decision framework</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">One program. Four professional bodies. CPD compliant.</strong> And unlike generic CPD workshops — GCS scores prove measurable cognitive improvement.</p>
          </div>`
      },
      {
        label: "⚠️ The Ethics Gap in Professional Education",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "Every Major Professional Scandal Was a Thinking Failure — Not an Expertise Failure.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Enron — MBAs and CAs. Bhopal — engineers and executives. Vyapam — medical professionals. The 2008 financial crisis — the best-credentialed bankers in the world. Every professional catastrophe was designed, approved, and executed by highly qualified people with deeply narrow thinking.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.8rem;">What professional colleges teach</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Ethics as a one-semester elective<br>✗ Codes of conduct — memorised<br>✗ Case studies read, not simulated<br>✗ No cross-domain thinking training<br>✗ No decision-quality measurement</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">What GITA TPO Advanced builds</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Live cross-domain ethical simulations<br>✓ Cognitive bias identification in professional contexts<br>✓ 360° consequence mapping<br>✓ GCS-certified ethical reasoning score<br>✓ Measurable decision quality improvement</p>
            </div>
          </div>`
      },
      {
        label: "🎯 TPO Advanced — The Program",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "360° Cognitive Development for India's Professional Elite.",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA TPO Advanced is designed for professional college students and early-career professionals. It runs alongside existing curriculum — with domain-specific case studies drawn from MBA, Law, Medical, and CA practice contexts.</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M1</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Cross-Domain Systems Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Break out of the domain tunnel. Think like a lawyer, doctor, and strategist — simultaneously. The cognitive skill that creates partners, partners-in-charge, and senior consultants.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M2</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Decision Quality Under Professional Pressure</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">How to make high-stakes decisions with incomplete information, time pressure, and conflicting interests — the reality of every senior professional role.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M3</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Professional Ethics — Applied, Not Theoretical</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Live simulations of ethical dilemmas drawn from MBA boardrooms, courtrooms, hospital wards, and audit firms. GCS ethical reasoning score — the credential no other institution offers.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M4</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">AI-Era Professional Positioning</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">How to work with AI in your professional domain without being replaced by it. Cognitive augmentation — using AI as leverage, not as a crutch.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">M5</div>
              <div><div style="font-size:0.82rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">GCS Certification — Professional Track</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Global Cognitive Score — professional-specific 360° cognitive profile. LinkedIn-shareable. Recognised by GITA partner organisations. The credential that proves leadership-grade thinking quality.</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Disruption to existing timetable</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">1 Sem</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Final year integration recommended</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">360° certified output per student</div>
            </div>
          </div>`
      },
      {
        label: "🏆 GITA Transformation Vision",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.18)",
        heading: "5 Lakh Professional Graduates. Zero 360° Thinking Certification. GITA Changes That.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.15);">
              <div style="font-size:0.82rem;color:#ff8080;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Problem</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">5 lakh+ professional graduates per year — domain experts with cognitive tunnel vision and zero 360° thinking credential</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);">
              <div style="font-size:0.82rem;color:#C9A84C;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Gap</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">No professional college in India offers a structured, measurable 360° cognitive development program with a globally portable credential</p>
            </div>
            <div style="padding:1.5rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.15);">
              <div style="font-size:0.82rem;color:#50C878;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">The Opportunity</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">First mover in 360° cognitive certification for professionals — GITA becomes the standard every employer and client expects</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);text-align:center;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#fff;line-height:1.8;font-style:italic;">"The professional college that gives India's first<br>360°-certified GCS batch becomes the benchmark<br>every other professional institution is measured against."</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#C9A84C;margin-bottom:0.5rem;">3 Reasons to Partner Now</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">① First-mover — only GITA partner professional college in your region<br>② CPD compliance — four professional bodies, one program<br>③ Student placement differentiation — GCS 360° score on every profile</p>
            </div>
            <div style="padding:1.2rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#C9A84C;margin-bottom:0.5rem;">What You Get</div>
              <p style="font-size:0.95rem;color:#C8D4EA;line-height:1.7;">① TPO Advanced full program delivery<br>② Domain-specific case library<br>③ Faculty development module<br>④ GCS 360° certification per student<br>⑤ CPD documentation for all bodies</p>
            </div>
          </div>`
      },
      {
        label: "🤝 Partner With GITA",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Start with One Batch. Give Your Graduates an Unbeatable Edge.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Starter</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">One Programme</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">MBA / LLB / MBBS / CA<br>60–120 students<br>1 semester pilot</p>
            </div>
            <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Recommended</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">Final Year</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Entire final year batch<br>Full TPO Advanced program<br>CPD documentation included</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Full Institution</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">All Years</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Year-wise 360° curriculum<br>Faculty trained<br>Institutional MOU</p>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.3);margin-bottom:1.5rem;">
            <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">30-Day Launch Roadmap</div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0.5rem;">
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 1–5</div><div style="font-size:0.78rem;color:#C8D4EA;">MOU signed &amp; onboarding</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 6–10</div><div style="font-size:0.78rem;color:#C8D4EA;">Cognitive Audit conducted</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 11–15</div><div style="font-size:0.78rem;color:#C8D4EA;">Gap report delivered</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.15);"><div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Day 16–20</div><div style="font-size:0.78rem;color:#C8D4EA;">Faculty briefing &amp; schedule</div></div>
              <div style="text-align:center;padding:0.8rem 0.4rem;background:rgba(80,200,120,0.06);border:1px solid rgba(80,200,120,0.2);"><div style="font-size:0.75rem;color:#50C878;font-weight:700;margin-bottom:0.3rem;">Day 21–30</div><div style="font-size:0.78rem;color:#C8D4EA;">Program begins</div></div>
            </div>
          </div>
          <button onclick="closeProfOverlay()" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Request Partnership Discussion →</button>`
      },
      {
        label: "💰 Investment & MOU",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Transparent Pricing. Risk-Free Start. CPD Compliant from Day One.",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.72rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Pilot</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹1,25,000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">1 Programme · 1 Semester<br>Up to 120 students<br>Full TPO Advanced delivery</div>
            </div>
            <div style="padding:1.8rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Full MOU Partnership</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹3,50,000<span style="font-size:1rem;font-weight:400;">/year</span></div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full Institution · All Programmes<br>Year-wise 360° curriculum<br>Faculty training included</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Per Student</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">₹1,050 (Pilot) · ₹700 (MOU)</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">CPD Documentation</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">All 4 bodies · Included in MOU</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">GCS 360° Certification</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">Included for every student</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ Pilot fee fully adjustable against annual MOU if signed within 3 months &nbsp;·&nbsp; ✦ Domain-specific case library included &nbsp;·&nbsp; ✦ CPD documentation for MBA / Law / Medical / CA — all included</p>
          </div>
          <button onclick="openMouOverlay('professional');closeProfOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Download MOU & Start Partnership →</button>`
      }
    ]
  },
  hi: {
    heroL1: "AI आपकी expertise को replicate कर सकता है।",
    heroL2: "जो नहीं कर सकता —",
    heroL3: "वो है 360° human thinking। GITA यही बनाती है — और certify करती है।",
    heroSub: "MBA, Law, Medical, CA — हर professional degree एक tunnel बनाती है। Deep domain expertise। Zero cognitive breadth। GITA वो tunnel तोड़ती है — और वो thinking quality बनाती है जो professionals को irreplaceable बनाती है।",
    cards: [
      {
        label: "👔 Professional Tunnel",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "जितना ज़्यादा Expert बनते हैं — उतना संकरा सोचने लगते हैं।",
        content: `
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">📊</div>
              <div style="font-size:0.82rem;font-weight:700;color:#4A90E2;margin-bottom:0.4rem;">MBA</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">सिर्फ business frameworks में सोचता है</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">⚖️</div>
              <div style="font-size:0.82rem;font-weight:700;color:#7B6CF6;margin-bottom:0.4rem;">Law</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">सिर्फ precedents में सोचता है</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">🏥</div>
              <div style="font-size:0.82rem;font-weight:700;color:#50C878;margin-bottom:0.4rem;">Medical</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">सिर्फ clinical protocols में सोचता है</div>
            </div>
            <div style="padding:1.3rem 1rem;text-align:center;background:rgba(255,165,0,0.05);border:1px solid rgba(255,165,0,0.2);">
              <div style="font-size:1.8rem;margin-bottom:0.5rem;">📋</div>
              <div style="font-size:0.82rem;font-weight:700;color:#FFA500;margin-bottom:0.4rem;">CA</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.5;">सिर्फ compliance में सोचता है</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"दुनिया के best decisions वो लोग लेते हैं जो इन सभी frameworks में एक साथ सोच सकते हैं। Professional education एक सिखाती है। GITA सब बनाती है।"</p>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">360° thinking कोई soft skill नहीं है। यह वो <strong style="color:#C9A84C">cognitive operating system</strong> है जो decide करता है कि professional expert रहेगा या leader बनेगा।</p>
          </div>`
      },
      {
        label: "🤖 AI आपके Domain में Already आ चुका है",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "AI ने Bar Exam Pass किया। Cancer Diagnose किया। CA Finals Pass किया। क्या बचा?",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">GPT-4 ने bar exam takers के top 10% में score किया। AI ने ophthalmologists से better diabetic retinopathy diagnose की। AI ने CA intermediate exams pass किए। आपकी degree जो domain expertise certify करती है — वो AI के पास already है।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.5rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">AI आज यह करता है 🤖</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Contract drafting और review<br>✗ Financial modelling और audit<br>✗ Differential diagnosis<br>✗ Market analysis और strategy<br>✗ Compliance checking</p>
            </div>
            <div style="padding:1.5rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:1rem;">सिर्फ Human यह कर सकता है 🧠</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Judgment के साथ ethical dilemmas navigate करना<br>✓ Human context और emotion पढ़ना<br>✓ Domain boundaries पार करके सोचना<br>✓ Uncertainty में lead करना<br>✓ Clients और teams का trust बनाना</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">AI era में survive करने वाला professional सबसे ज़्यादा knowledgeable नहीं होगा। वो होगा जिसकी <strong style="color:#C9A84C">thinking quality superior</strong> है — एकमात्र चीज़ जो AI replicate नहीं कर सकता।</p>
          </div>`
      },
      {
        label: "📉 Leadership Ceiling",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "हर Professional एक Wall से टकराता है। वो Wall हमेशा Cognitive होती है।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Technical excellence professionals को mid-career तक ले जाती है। उसके बाद — promotions, partnerships, leadership roles — यह सब पूरी तरह thinking quality से decide होते हैं। ज़्यादातर professionals यहीं रुक जाते हैं। Expertise की कमी से नहीं। Cognitive breadth की कमी से।</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,80,80,0.2);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#ff8080;font-weight:700;line-height:1;">5 साल</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Technical skills peak — फिर plateau</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,165,0,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#FFA500;font-weight:700;line-height:1;">10 साल</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Leadership roles — expertise नहीं, thinking quality माँगते हैं</div>
            </div>
            <div style="padding:1.3rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.3);text-align:center;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.5rem;color:#C9A84C;font-weight:700;line-height:1;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.4rem;">Leadership-grade thinking quality का credential</div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"GITA cognitive ceiling identify करता है — और systematically तोड़ता है।"</p>
          </div>`
      },
      {
        label: "📋 CPD + Accreditation Compliance",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "TPO Advanced CPD qualify करता है। Compliance और Cognitive Growth — एक साथ।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Continuing Professional Development MBA institutions, Bar Council, Medical Council और ICAI — सब में mandatory है। ज़्यादातर institutions generic workshops से box check करती हैं। GITA TPO Advanced CPD hours fulfill करता है — और actually thinking quality upgrade करता है।</p>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1.2rem 0.8rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#4A90E2;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">MBA / B-Schools</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">AICTE PG outcome documentation + leadership competency</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#7B6CF6;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">Law</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">Bar Council CPD credits + judicial reasoning</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#50C878;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">Medical</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">NMC CME credits + clinical decision quality</p>
            </div>
            <div style="padding:1.2rem 0.8rem;background:rgba(255,165,0,0.05);border:1px solid rgba(255,165,0,0.2);text-align:center;">
              <div style="font-size:0.78rem;color:#FFA500;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:0.5rem;">CA / CMA</div>
              <p style="font-size:0.85rem;color:#C8D4EA;line-height:1.5;">ICAI CPE hours + strategic decision framework</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;"><strong style="color:#C9A84C">एक program। चार professional bodies। CPD compliant।</strong> और generic CPD workshops के unlike — GCS scores measurable cognitive improvement prove करते हैं।</p>
          </div>`
      },
      {
        label: "⚠️ Professional Education का Ethics Gap",
        labelColor: "#7B6CF6",
        border: "rgba(123,108,246,0.2)",
        heading: "हर बड़ा Professional Scandal एक Thinking Failure था — Expertise Failure नहीं।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">Enron — MBAs और CAs। Bhopal — engineers और executives। Vyapam — medical professionals। 2008 financial crisis — दुनिया के best-credentialed bankers। हर professional catastrophe highly qualified लोगों ने design, approve और execute किया — जिनकी thinking deeply narrow थी।</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(123,108,246,0.05);border:1px solid rgba(123,108,246,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#7B6CF6;text-transform:uppercase;margin-bottom:0.8rem;">Professional colleges क्या सिखाते हैं</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✗ Ethics — one semester elective<br>✗ Codes of conduct — rote learning<br>✗ Case studies पढ़े, simulate नहीं<br>✗ Cross-domain thinking — zero<br>✗ Decision quality measurement — zero</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GITA TPO Advanced क्या build करता है</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">✓ Live cross-domain ethical simulations<br>✓ Professional contexts में cognitive bias identification<br>✓ 360° consequence mapping<br>✓ GCS-certified ethical reasoning score<br>✓ Measurable decision quality improvement</p>
            </div>
          </div>`
      },
      {
        label: "🎯 TPO Advanced — Program",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "India के Professional Elite के लिए 360° Cognitive Development।",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.8rem;">GITA TPO Advanced professional college students और early-career professionals के लिए design किया गया है। Existing curriculum के साथ चलता है — MBA, Law, Medical और CA practice contexts से drawn domain-specific case studies के साथ।</p>
          <div style="display:flex;flex-direction:column;gap:0px;margin-bottom:1.8rem;border:1px solid rgba(201,168,76,0.2);">
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M1</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Cross-Domain Systems Thinking</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Domain tunnel तोड़ें। Lawyer, doctor और strategist की तरह एक साथ सोचें। वो cognitive skill जो partners, partners-in-charge और senior consultants बनाती है।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M2</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Professional Pressure में Decision Quality</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Incomplete information, time pressure और conflicting interests में high-stakes decisions कैसे लें — हर senior professional role की reality।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M3</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">Professional Ethics — Applied, Theory नहीं</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">MBA boardrooms, courtrooms, hospital wards और audit firms से drawn ethical dilemmas की live simulations। GCS ethical reasoning score — कोई दूसरी institution offer नहीं करती।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(255,255,255,0.015);border-bottom:1px solid rgba(201,168,76,0.1);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#C9A84C;font-weight:700;">M4</div>
              <div><div style="font-size:0.82rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">AI-Era Professional Positioning</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">अपने professional domain में AI के साथ कैसे काम करें बिना उससे replace हुए। Cognitive augmentation — AI को leverage की तरह use करें, crutch की तरह नहीं।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:56px 1fr;gap:1rem;padding:1.3rem 1.5rem;background:rgba(201,168,76,0.03);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;color:#50C878;font-weight:700;">M5</div>
              <div><div style="font-size:0.82rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.4rem;">GCS Certification — Professional Track</div><p style="font-size:1rem;color:#C8D4EA;line-height:1.6;">Global Cognitive Score — professional-specific 360° cognitive profile। LinkedIn-shareable। GITA partner organisations में recognised। Leadership-grade thinking quality prove करने वाला credential।</p></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;">
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Existing timetable में disruption</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;">1 Sem</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">Final year integration recommended</div>
            </div>
            <div style="padding:1rem;text-align:center;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#50C878;font-weight:700;">GCS</div>
              <div style="font-size:0.88rem;color:#B8C8E0;margin-top:0.3rem;">360° certified output per student</div>
            </div>
          </div>`
      },
      {
        label: "🤝 GITA के साथ Partner करें",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "एक Batch से शुरू करें। Graduates को Unbeatable Edge दें।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Starter</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">एक Programme</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">MBA / LLB / MBBS / CA<br>60–120 students<br>1 semester pilot</p>
            </div>
            <div style="padding:1.5rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.82rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Recommended</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">Final Year</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Entire final year batch<br>Full TPO Advanced program<br>CPD documentation included</p>
            </div>
            <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.82rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:0.8rem;">Full Institution</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#C9A84C;font-weight:700;margin-bottom:0.5rem;">सभी साल</div>
              <p style="font-size:0.88rem;color:#B8C8E0;line-height:1.6;">Year-wise 360° curriculum<br>Faculty trained<br>Institutional MOU</p>
            </div>
          </div>
          <button onclick="closeProfOverlay()" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Partnership Discussion शुरू करें →</button>`
      },
      {
        label: "💰 Investment और MOU",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.3)",
        heading: "Transparent Pricing। Risk-Free शुरुआत। Day One से CPD Compliant।",
        content: `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.8rem;">
            <div style="padding:1.8rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.2);text-align:center;">
              <div style="font-size:0.72rem;color:#8A97B8;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Pilot</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹1,25,000</div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">1 Programme · 1 Semester<br>120 students तक<br>Full TPO Advanced delivery</div>
            </div>
            <div style="padding:1.8rem;background:rgba(201,168,76,0.06);border:2px solid rgba(201,168,76,0.4);text-align:center;">
              <div style="font-size:0.72rem;color:#C9A84C;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:0.8rem;">Full MOU Partnership</div>
              <div style="font-family:'Cormorant Garamond',serif;font-size:2.2rem;color:#C9A84C;font-weight:700;line-height:1;margin-bottom:0.5rem;">₹3,50,000<span style="font-size:1rem;font-weight:400;">/year</span></div>
              <div style="font-size:0.85rem;color:#B8C8E0;line-height:1.6;">Full Institution · सभी Programmes<br>Year-wise 360° curriculum<br>Faculty training included</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-bottom:1.5rem;">
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">Per Student</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">₹1,050 (Pilot) · ₹700 (MOU)</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">CPD Documentation</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">4 bodies · MOU में included</div>
            </div>
            <div style="padding:1rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);text-align:center;">
              <div style="font-size:0.75rem;color:#C9A84C;font-weight:700;margin-bottom:0.3rem;">GCS 360° Certification</div>
              <div style="font-size:0.88rem;color:#B8C8E0;">हर student के लिए included</div>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);margin-bottom:1.5rem;">
            <p style="font-size:0.95rem;color:#D4DFF0;line-height:1.75;">✦ Pilot fee 3 महीने में MOU sign होने पर fully adjust &nbsp;·&nbsp; ✦ Domain-specific case library included &nbsp;·&nbsp; ✦ MBA / Law / Medical / CA — सभी के CPD documentation included</p>
          </div>
          <button onclick="openMouOverlay('professional');closeProfOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">MOU Download करें और Partnership शुरू करें →</button>`
      }
    ]
  }
};

// ============================================================
// PROFESSIONAL PARENTS DATA (PT_PROF) — EN + HI
// ============================================================
const PT_PROF = {
  en: {
    dividerLabel: "&#128106; For Parents",
    dividerSub: "The highest-stakes section — your investment is already made",
    heroQuote: "You spent ₹20–50 lakh on a professional degree.",
    heroQuote2: "AI just learned to do the same job — for free.",
    heroQuote3: "What exactly did you pay for?",
    heroSub: "This is not a criticism. This is the question every parent of an MBA, Doctor, Lawyer, or CA student must ask — before it is too late.",
    cards: [
      {
        label: "💰 The Investment Reality Check",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "₹20–50 Lakh Spent. The Degree Is in Hand. Now What?",
        content: `
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">₹20L+</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Avg MBA cost (private B-school)</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">₹50L+</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Avg MBBS cost (private medical)</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">5 Yrs</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Average duration of professional degree</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Hours of 360° thinking training in any program</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"You paid for domain knowledge. You did not pay for thinking quality. Nobody offered it — and nobody told you it was missing."</p>
          </div>`
      },
      {
        label: "🤖 The AI Question Every Parent Must Answer",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "Your Child's Degree Teaches What AI Already Knows. What Will Make Them Irreplaceable?",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">This is not a hypothetical future. AI tools are already replacing junior lawyers, junior doctors, junior accountants, and junior analysts in India and globally. The question is not whether this will happen. The question is whether your child will be the one directing AI — or the one replaced by it.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">Child without 360° thinking ❌</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Domain expert — easily replicated by AI<br>Follows protocols — cannot challenge them<br>Waits for instructions — cannot lead<br>Solves known problems — cannot navigate unknown ones</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">Child with GCS 360° thinking ✓</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Thinks across domains — AI cannot replicate<br>Questions protocols — drives improvement<br>Leads through uncertainty — commands trust<br>Navigates ambiguity — the rarest professional skill</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS certification is the proof that your child has what AI cannot replace. <strong style="color:#C9A84C">It is the most valuable credential they will ever add to their degree.</strong></p>
          </div>`
      },
      {
        label: "⚠️ The Hidden Risk",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "Highly Qualified. Cognitively Narrow. The Most Dangerous Combination.",
        content: `
          <div style="padding:1.5rem;background:rgba(255,80,80,0.06);border:1px solid rgba(255,80,80,0.25);margin-bottom:1.5rem;">
            <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;">The most catastrophic professional failures in history were made by <strong style="color:#ff8080">the most highly qualified people</strong>. Enron's CFO was a Harvard MBA. The Bhopal plant managers were top engineers. The Vyapam doctors were licensed professionals. High qualification with narrow thinking is not protection — it is amplified risk.</p>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"A narrow thinker with a powerful degree does more damage than an uneducated person with limited influence."</p>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">360° thinking is not an add-on. It is <strong style="color:#C9A84C">the cognitive foundation that makes a professional education safe to society</strong> — and genuinely valuable to your child's career.</p>
          </div>`
      },
      {
        label: "🔍 Parent's Honest Audit",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "5 Questions Every Professional Degree Parent Must Ask — Honestly.",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">1. </span>Does your child know <strong style="color:#fff">how to think</strong> — or only what to think about within their domain?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">2. </span>Can they make a <strong style="color:#fff">high-stakes decision</strong> under pressure with incomplete information?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">3. </span>Can they think <strong style="color:#fff">across domains</strong> — or only inside the one they studied?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">4. </span>Do they have a <strong style="color:#fff">verifiable cognitive credential</strong> — or only a domain degree?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">5. </span>Will they be <strong style="color:#fff">directing AI</strong> in 10 years — or competing with it?</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"If you cannot answer all five confidently — GITA is the next step."</p>
          </div>`
      },
      {
        label: "💡 What GITA Does for Your Child",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "We Add What Every Professional Degree Leaves Out.",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.8rem;">
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;line-height:1;">01</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Baseline Audit</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">360° cognitive profile — exactly where your child's thinking stands across all dimensions. No guessing.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;line-height:1;">02</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Advanced Program</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">5-module 360° cognitive development. Domain-specific. Measurable. Runs alongside their degree — no disruption.</p></div>
            </div>
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;line-height:1;">03</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS 360° Certification</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Globally portable credential. LinkedIn-shareable. Recognised by employers. Proves what no domain degree can — the quality of your child's thinking.</p></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"Your child has the degree. GITA gives them the edge that degree cannot."</p>
          </div>`
      },
      {
        label: "🇮🇳 A Nation Built on Professional Thinking",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.18)",
        heading: "India's Professionals Lead Society. Their Thinking Quality Is Everyone's Responsibility.",
        content: `
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#C8D4EA;line-height:2;text-align:center;">
              A doctor with narrow thinking misdiagnoses patients.<br>
              A lawyer with narrow thinking misrepresents justice.<br>
              A manager with narrow thinking misallocates resources.<br>
              <strong style="color:#fff">360° thinking is not a luxury — it is a professional obligation.</strong><br>
              <em style="color:#C9A84C">And GITA is the only institution that certifies it.</em>
            </p>
          </div>
          <button onclick="openContact();closeProfOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">Enrol Your Child in GITA Today →</button>`
      }
    ]
  },
  hi: {
    dividerLabel: "&#128106; अभिभावकों के लिए",
    dividerSub: "सबसे ज़रूरी section — आपका investment already हो चुका है",
    heroQuote: "आपने professional degree पर ₹20–50 लाख खर्च किए।",
    heroQuote2: "AI ने अभी-अभी वही काम free में सीख लिया।",
    heroQuote3: "आपने exactly किस चीज़ के लिए pay किया?",
    heroSub: "यह criticism नहीं है। यह वो सवाल है जो MBA, Doctor, Lawyer या CA student के हर parent को पूछना चाहिए — देर होने से पहले।",
    cards: [
      {
        label: "💰 Investment Reality Check",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "₹20–50 लाख खर्च। Degree हाथ में। अब क्या?",
        content: `
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;margin-bottom:1.8rem;">
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">₹20L+</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Avg MBA cost (private B-school)</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#ff8080;font-weight:700;">₹50L+</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Avg MBBS cost (private medical)</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">5 साल</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">Professional degree की average duration</div>
            </div>
            <div style="padding:1.2rem 0.8rem;text-align:center;background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);">
              <div style="font-family:'Cormorant Garamond',serif;font-size:2rem;color:#C9A84C;font-weight:700;">0</div>
              <div style="font-size:0.82rem;color:#B8C8E0;margin-top:0.3rem;">360° thinking training के घंटे — किसी भी program में</div>
            </div>
          </div>
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"आपने domain knowledge के लिए pay किया। Thinking quality के लिए नहीं। किसी ने offer नहीं किया — और किसी ने नहीं बताया कि यह missing है।"</p>
          </div>`
      },
      {
        label: "🤖 वो AI सवाल जो हर Parent को Answer करना है",
        labelColor: "#FF7B54",
        border: "rgba(255,100,60,0.2)",
        heading: "आपके बच्चे की Degree वो सिखाती है जो AI पहले से जानता है। Irreplaceable कौन सी चीज़ बनाएगी?",
        content: `
          <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;margin-bottom:1.5rem;">यह hypothetical future नहीं है। AI tools already India और globally junior lawyers, junior doctors, junior accountants और junior analysts को replace कर रहे हैं। सवाल यह नहीं कि यह होगा या नहीं। सवाल यह है — क्या आपका बच्चा AI को direct करेगा, या AI से replace होगा?</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.2rem;margin-bottom:1.5rem;">
            <div style="padding:1.3rem;background:rgba(255,80,80,0.05);border:1px solid rgba(255,80,80,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#ff8080;text-transform:uppercase;margin-bottom:0.8rem;">360° thinking के बिना बच्चा ❌</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Domain expert — AI easily replicate करता है<br>Protocols follow करता है — challenge नहीं कर सकता<br>Instructions का wait करता है — lead नहीं कर सकता<br>Known problems solve करता है — unknown navigate नहीं</p>
            </div>
            <div style="padding:1.3rem;background:rgba(80,200,120,0.05);border:1px solid rgba(80,200,120,0.2);">
              <div style="font-size:0.85rem;font-weight:700;color:#50C878;text-transform:uppercase;margin-bottom:0.8rem;">GCS 360° thinking वाला बच्चा ✓</div>
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;">Domains पार करके सोचता है — AI replicate नहीं कर सकता<br>Protocols question करता है — improvement drive करता है<br>Uncertainty में lead करता है — trust command करता है<br>Ambiguity navigate करता है — सबसे rare professional skill</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">GCS certification यह proof है कि आपके बच्चे के पास वो है जो AI replace नहीं कर सकता। <strong style="color:#C9A84C">यह सबसे valuable credential है जो वो कभी अपनी degree में add करेंगे।</strong></p>
          </div>`
      },
      {
        label: "⚠️ छुपा हुआ Risk",
        labelColor: "#ff8080",
        border: "rgba(255,80,80,0.2)",
        heading: "Highly Qualified। Cognitively Narrow। सबसे Dangerous Combination।",
        content: `
          <div style="padding:1.5rem;background:rgba(255,80,80,0.06);border:1px solid rgba(255,80,80,0.25);margin-bottom:1.5rem;">
            <p style="font-size:1.05rem;color:#C8D4EA;line-height:1.85;">इतिहास की सबसे catastrophic professional failures <strong style="color:#ff8080">सबसे highly qualified लोगों ने</strong> की थीं। Enron का CFO Harvard MBA था। Bhopal के plant managers top engineers थे। Vyapam के doctors licensed professionals थे। High qualification के साथ narrow thinking protection नहीं है — यह amplified risk है।</p>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(255,255,255,0.02);border-left:4px solid #C9A84C;margin-bottom:1.2rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.3rem;color:#fff;line-height:1.7;font-style:italic;">"Powerful degree के साथ narrow thinker उससे ज़्यादा नुकसान करता है जितना एक uneducated person कर सकता है।"</p>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.2);">
            <p style="font-size:1rem;color:#D4DFF0;line-height:1.75;">360° thinking add-on नहीं है। यह <strong style="color:#C9A84C">वो cognitive foundation है जो professional education को society के लिए safe बनाती है</strong> — और आपके बच्चे के career के लिए genuinely valuable।</p>
          </div>`
      },
      {
        label: "🔍 Parent का खुद का Audit",
        labelColor: "#4A90E2",
        border: "rgba(74,144,226,0.2)",
        heading: "हर Professional Degree Parent के लिए 5 ज़रूरी सवाल — ईमानदारी से।",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.5rem;">
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">1. </span>क्या आपका बच्चा जानता है <strong style="color:#fff">कैसे सोचें</strong> — या सिर्फ अपने domain में क्या सोचें?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">2. </span>क्या वो <strong style="color:#fff">high-stakes decision</strong> ले सकता है pressure में incomplete information के साथ?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">3. </span>क्या वो <strong style="color:#fff">domains पार करके सोच</strong> सकता है — या सिर्फ जो पढ़ा उसी में?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">4. </span>क्या उनके पास <strong style="color:#fff">verifiable cognitive credential</strong> है — या सिर्फ domain degree?</p>
            </div>
            <div style="padding:1rem 1.2rem;background:rgba(74,144,226,0.05);border:1px solid rgba(74,144,226,0.15);border-left:3px solid #C9A84C;">
              <p style="font-size:1rem;color:#C8D4EA;line-height:1.7;"><span style="color:#C9A84C;font-weight:700;">5. </span>10 साल बाद क्या वो <strong style="color:#fff">AI को direct</strong> करेंगे — या उससे compete?</p>
            </div>
          </div>
          <div style="padding:0.9rem 1.2rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"अगर पाँचों का confident जवाब नहीं आया — GITA अगला कदम है।"</p>
          </div>`
      },
      {
        label: "💡 GITA आपके बच्चे के लिए क्या करता है",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.25)",
        heading: "हम वो Add करते हैं जो हर Professional Degree छोड़ देती है।",
        content: `
          <div style="display:flex;flex-direction:column;gap:0.8rem;margin-bottom:1.8rem;">
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;line-height:1;">01</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS Baseline Audit</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">360° cognitive profile — exactly आपके बच्चे की thinking कहाँ है सभी dimensions में। No guessing।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#C9A84C;font-weight:700;line-height:1;">02</div>
              <div><div style="font-size:0.8rem;color:#C9A84C;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">TPO Advanced Program</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">5-module 360° cognitive development। Domain-specific। Measurable। Degree के साथ चलता है — कोई disruption नहीं।</p></div>
            </div>
            <div style="display:grid;grid-template-columns:36px 1fr;gap:1rem;padding:1rem 1.2rem;background:rgba(80,200,120,0.04);border:1px solid rgba(80,200,120,0.2);align-items:start;">
              <div style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;color:#50C878;font-weight:700;line-height:1;">03</div>
              <div><div style="font-size:0.8rem;color:#50C878;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:0.3rem;">GCS 360° Certification</div><p style="font-size:0.95rem;color:#C8D4EA;line-height:1.6;">Globally portable credential। LinkedIn-shareable। Employers में recognised। वो prove करता है जो कोई domain degree नहीं कर सकती — आपके बच्चे की thinking quality।</p></div>
            </div>
          </div>
          <div style="padding:1.2rem 1.5rem;background:rgba(201,168,76,0.07);border:1px solid rgba(201,168,76,0.25);text-align:center;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.2rem;color:#fff;line-height:1.7;font-style:italic;">"Degree आपके बच्चे के पास है। GITA उन्हें वो edge देता है जो degree नहीं दे सकती।"</p>
          </div>`
      },
      {
        label: "🇮🇳 Professional Thinking पर टिका देश",
        labelColor: "#C9A84C",
        border: "rgba(201,168,76,0.18)",
        heading: "India के Professionals Society को Lead करते हैं। उनकी Thinking Quality सबकी ज़िम्मेदारी है।",
        content: `
          <div style="padding:1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(201,168,76,0.15);margin-bottom:1.5rem;">
            <p style="font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#C8D4EA;line-height:2;text-align:center;">
              Narrow thinking वाला doctor patients को misdiagnose करता है।<br>
              Narrow thinking वाला lawyer justice को misrepresent करता है।<br>
              Narrow thinking वाला manager resources को misallocate करता है।<br>
              <strong style="color:#fff">360° thinking luxury नहीं है — यह professional obligation है।</strong><br>
              <em style="color:#C9A84C">और GITA एकमात्र institution है जो इसे certify करती है।</em>
            </p>
          </div>
          <button onclick="openContact();closeProfOverlay();" style="width:100%;background:#C9A84C;color:#060f1e;border:none;padding:1.3rem;font-size:1.1rem;font-weight:700;cursor:pointer;letter-spacing:0.04em;font-family:'Cormorant Garamond',serif;">आज ही GITA में Enrol करें →</button>`
      }
    ]
  }
};

// ============================================================
// PROFESSIONAL OVERLAY — RENDER ENGINE
// ============================================================
let profLang = 'en';

function renderProfOverlay() {
  const t = CT_PROF[profLang];

  document.getElementById('prof-hero').innerHTML = `
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#C9A84C;line-height:1.4;margin-bottom:0.7rem;">${t.heroL1}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:300;color:#8A97B8;line-height:1.4;margin-bottom:0.7rem;">${t.heroL2}</h1>
    <h1 style="font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,3.2rem);font-weight:600;color:#fff;line-height:1.4;margin-bottom:2rem;">${t.heroL3}</h1>
    <div style="width:60px;height:1px;background:rgba(201,168,76,0.4);margin:0 auto 1.8rem;"></div>
    <p style="font-size:1.1rem;color:#B8C8E0;line-height:1.9;max-width:640px;margin:0 auto;">${t.heroSub}</p>`;

  const cardsEl = document.getElementById('prof-cards');
  cardsEl.innerHTML = t.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.4rem 2.8rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2.1rem);font-weight:300;color:#fff;line-height:1.4;margin-bottom:1.6rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('');

  renderProfParents(profLang);
}

function setProfLang(lang) {
  profLang = lang;
  const enBtn = document.getElementById('profBtnEN');
  const hiBtn = document.getElementById('profBtnHI');
  if(enBtn && hiBtn) {
    enBtn.style.background = lang==='en' ? '#C9A84C' : 'transparent';
    enBtn.style.color      = lang==='en' ? '#060f1e' : '#8A97B8';
    enBtn.style.border     = lang==='en' ? 'none' : '1px solid rgba(255,255,255,0.15)';
    hiBtn.style.background = lang==='hi' ? '#C9A84C' : 'transparent';
    hiBtn.style.color      = lang==='hi' ? '#060f1e' : '#8A97B8';
    hiBtn.style.border     = lang==='hi' ? 'none' : '1px solid rgba(255,255,255,0.15)';
  }
  renderProfOverlay();
  document.getElementById('profOverlay').scrollTop = 0;
}

function openProfOverlay() {
  profLang = 'en';
  renderProfOverlay();
  const ov = document.getElementById('profOverlay');
  ov.style.display = 'block';
  ov.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.body.classList.add('overlay-open');
  document.getElementById('profBtnEN').style.background = '#C9A84C';
  document.getElementById('profBtnEN').style.color = '#060f1e';
  document.getElementById('profBtnEN').style.border = 'none';
  document.getElementById('profBtnHI').style.background = 'transparent';
  document.getElementById('profBtnHI').style.color = '#8A97B8';
  document.getElementById('profBtnHI').style.border = '1px solid rgba(255,255,255,0.15)';
  document.getElementById('profPAEN').style.background = '#C9A84C';
  document.getElementById('profPAEN').style.color = '#060f1e';
  document.getElementById('profPAHI').style.background = 'transparent';
  document.getElementById('profPAHI').style.color = '#8A97B8';
}

function closeProfOverlay() {
  document.getElementById('profOverlay').style.display = 'none';
  document.body.style.overflow = '';
  document.body.classList.remove('overlay-open');
}

function scrollToProfParents() {
  const ov = document.getElementById('profOverlay');
  const el = document.getElementById('prof-parents-section');
  const doScroll = () => { if(el) ov.scrollTop = el.offsetTop - 60; };
  if(!ov || ov.style.display === 'none' || ov.style.display === '') {
    openProfOverlay();
    setTimeout(doScroll, 900);
  } else { doScroll(); }
}

function setProfParentsLang(lang) {
  renderProfParents(lang);
  const enBtn = document.getElementById('profPAEN');
  const hiBtn = document.getElementById('profPAHI');
  if(enBtn && hiBtn) {
    enBtn.style.background = lang==='en' ? '#C9A84C' : 'transparent';
    enBtn.style.color      = lang==='en' ? '#060f1e' : '#8A97B8';
    hiBtn.style.background = lang==='hi' ? '#C9A84C' : 'transparent';
    hiBtn.style.color      = lang==='hi' ? '#060f1e' : '#8A97B8';
  }
  const ov = document.getElementById('profOverlay');
  const el = document.getElementById('prof-parents-section');
  if(ov && el) setTimeout(() => { ov.scrollTop = el.offsetTop - 60; }, 50);
}

function renderProfParents(lang) {
  const el = document.getElementById('prof-parents-section');
  if(!el) return;
  const p = PT_PROF[lang === 'hi' ? 'hi' : 'en'];
  el.innerHTML = `
    <div style="display:flex;align-items:center;gap:1.5rem;margin-bottom:0.8rem;">
      <div style="flex:1;height:1px;background:linear-gradient(to right,transparent,rgba(201,168,76,0.4),transparent);"></div>
      <div style="text-align:center;padding:0.8rem 2rem;background:rgba(201,168,76,0.08);border:1px solid rgba(201,168,76,0.3);">
        <div style="font-size:1rem;font-weight:700;color:#C9A84C;letter-spacing:0.15em;">${p.dividerLabel}</div>
        <div style="font-size:0.88rem;color:#8A97B8;margin-top:0.3rem;">${p.dividerSub}</div>
      </div>
      <div style="flex:1;height:1px;background:linear-gradient(to left,transparent,rgba(201,168,76,0.4),transparent);"></div>
    </div>
    <div style="text-align:center;padding:2.5rem 2rem;background:rgba(201,168,76,0.03);border:1px solid rgba(201,168,76,0.15);margin-bottom:2rem;">
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#C9A84C;line-height:1.7;font-weight:300;font-style:italic;">${p.heroQuote2}</p>
      <p style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,1.8rem);color:#fff;line-height:1.7;font-weight:600;">${p.heroQuote3}</p>
      <div style="width:50px;height:1px;background:rgba(201,168,76,0.4);margin:1.2rem auto;"></div>
      <p style="font-size:1.05rem;color:#B8C8E0;line-height:1.8;">${p.heroSub}</p>
    </div>
    ${p.cards.map(c => `
    <div style="background:rgba(255,255,255,0.02);border:1px solid ${c.border};padding:2.2rem 2.5rem;margin-bottom:1.5rem;">
      <span style="font-size:0.82rem;color:${c.labelColor};letter-spacing:0.2em;text-transform:uppercase;margin-bottom:1.2rem;display:block;">${c.label}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(1.5rem,3vw,2rem);font-weight:300;color:#fff;line-height:1.45;margin-bottom:1.4rem;">${c.heading}</h2>
      ${c.content}
    </div>`).join('')}`;
}