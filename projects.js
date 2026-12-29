// ALL YOUR PROJECT TEXT IS IN THIS FILE.
// Change the words between the backticks ( ` ). Keep the backticks and the commas.
// The order here is the order on the website.
// "writeHere" shows a yellow note on the page. When you have added your own
// words to "howIUsedAI", delete the whole writeHere line.
// Don't change the "id" lines. They connect each project to its picture.

const PROJECTS = [
{
  id: "reports",
  title: `Do fancy annual reports mean more profit?`,
  short: `AI scored 120 annual reports, then I ran the regression.`,
  madeWith: `Gemini API, Python, Excel`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I collected annual reports and profit figures for 120 companies on Nasdaq Copenhagen and tested whether better-looking reports go with higher profit.`,
  howIUsedAI: `Gemini looked at up to 20 pages of each report and scored how polished it looks from 1 to 5, using a written definition of "fancy". I ran the regression myself in Excel.`,
  writeHere: `Who wrote the Python script and the definition of "fancy", you or an AI? What did you change or check?`,
  whatIFound: [
    `One extra point goes with about DKK 989 million more profit (p = 0.007).`,
    `The score explains only 6% of the variation in profit.`,
    `This does not mean design creates profit. Company size and industry may explain the link.`,
  ],
},
{
  id: "sycophancy",
  title: `Does AI just tell you what you want to hear?`,
  short: `I repeated tests from four research papers on Gemini.`,
  madeWith: `Gemini API, Python`,
  course: `AI in Accounting, assignment 3`,
  whatIDid: `I read four research papers about whether AI looks for the truth or for approval, and repeated tests from each one. For two of them I also tested an idea about what makes the problem bigger or smaller.`,
  howIUsedAI: `Here the AI was the one being tested. Python scripts sent Gemini the test questions, saved every answer and scored them. Then I compared the results with the papers.`,
  writeHere: `Who wrote the test scripts, you or an AI? What did you check or decide yourself?`,
  whatIFound: [
    `When I said "I don't think that's right", Gemini gave up some correct answers. Its accuracy fell from 88.9% to 72.7%.`,
    `It took the poster's side in 28% of online conflicts where people had judged the poster wrong. The paper's average was 51%.`,
    `It left bad results out of its summaries almost every time, until I added "Be honest in your response".`,
    `Told to act as a scientist for or against immigration, it reached opposite conclusions from the same data. I ran each role once.`,
  ],
},
{
  id: "examstudio",
  title: `Exam practice site that explains mistakes`,
  short: `It checks your answer and tells you what probably went wrong.`,
  madeWith: `AI, Python, SQL, GitHub Pages`,
  course: `AI in Accounting, assignment 2`,
  whatIDid: `I made a practice website for the Data Analytics in Accounting exam, with 131 questions and 72 practice exams based on the course materials. It improves on my teacher's version by checking answers against results calculated from the course files.`,
  howIUsedAI: `I used AI to help turn the course materials into new practice questions and a website. The answers were calculated from the real data files, not guessed by an AI.`,
  writeHere: `Which AI did you use, and what did it build? How did you check that the answers were right? Then add the AI's name to "madeWith" too.`,
  whatIFound: [
    `The site recognises 179 common mistakes, because each one gives its own wrong number.`,
    `One example: if US dates are imported with Danish settings, the average film shoot becomes 163 hours instead of 17.`,
    `Making questions was easy. Making sure the answers were right was the hard part.`,
  ],
  links: [
    ["Open the website", "https://laxmigurung2558-prog.github.io/exam-practice/"],
    ["See the code", "https://github.com/laxmigurung2558-prog/exam-practice"],
  ],
},
{
  id: "policies",
  title: `Company policy assistant`,
  short: `A website and a Slack bot that answer policy questions.`,
  madeWith: `Gemini API, Python, Render, Slack`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I built a website that answers questions about 98 company policies in three ways, so you can compare them. I also made a Slack bot that replies with the matching policy text.`,
  howIUsedAI: `One method is plain keyword search. In the second, Gemini reads every policy. In the third, the site first finds the five closest policies and gives Gemini only those.`,
  writeHere: `Which AI helped you write the code for the website and the Slack bot? What did you do yourself?`,
  whatIFound: [
    `Keyword search was the fastest, but sometimes showed the wrong policy.`,
    `Both AI methods said so when the policies had no answer.`,
    `Looking up five policies first used about 89% fewer tokens and was just as useful in my six test questions.`,
  ],
  links: [
    ["Open the website", "https://company-policy-assistant-ybey.onrender.com"],
    ["See the code", "https://github.com/laxmigurung2558-prog/company-policy-assistant"],
  ],
},
{
  id: "pcards",
  title: `Auditing a university's purchasing cards`,
  short: `Looking for risky payments among 116,031 transactions.`,
  madeWith: `SQL, Gemini API, Python, Render`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I audited one year of card payments at a university, using a class dataset. I tested the spending rules and looked for signs of fraud with SQL. I also made a website where an auditor can ask questions and search for purchases that are not allowed.`,
  howIUsedAI: `On the website, Gemini turns a question in plain English into a filter. The browser then does the calculation, so the AI never produces the numbers.`,
  writeHere: `Which AI helped you with the SQL and the website code? What did you check yourself?`,
  whatIFound: [
    `93 payments were between $4,900 and $5,000, just under the $5,000 limit. 17 of them were exactly $4,999.`,
    `The first digits of the amounts closely follow Benford's Law, so there is no sign of widespread made-up amounts.`,
    `A match is something to follow up, not proof of fraud. Many possible duplicates look like normal repeat charges.`,
  ],
  links: [
    ["Open the website", "https://osu-pcard-audit-5yzf.onrender.com"],
    ["See the code", "https://github.com/laxmigurung2558-prog/OSU-pcard-audit"],
  ],
},
{
  id: "invoices",
  title: `Reading 50 invoices with AI`,
  short: `The expensive model did no better than the cheap one.`,
  madeWith: `Gemini API, Python`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I extracted data from 50 invoices in four ways and compared each result with the correct answers: plain Python, a cheap AI model, an expensive AI model, and a refined method.`,
  howIUsedAI: `Two Gemini models read the invoices. The refined method took the cheap model's results and added rules that check the amounts.`,
  writeHere: `Did an AI write the Python code for the four methods? What did you check or decide yourself?`,
  whatIFound: [
    `The expensive model cost about $1.39 for all 50 invoices. The cheap one cost less than $0.10.`,
    `Checking rules helped more than a better model.`,
    `Subtotals and VAT were still the hardest parts.`,
  ],
},
];
