// ALL YOUR PROJECT TEXT IS IN THIS FILE.
// Change the words between the backticks ( ` ). Keep the backticks and the commas.
// The order here is the order on the website.
// "howIUsedAI" says what the AI did and what you did. Keep it true.
// Don't change the "id" lines. They connect each project to its picture.

const PROJECTS = [
{
  id: "reports",
  title: `Do fancy annual reports mean more profit?`,
  short: `AI scored 120 annual reports, then I ran the regression.`,
  madeWith: `ChatGPT, Claude, Gemini API, Python, Excel`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I collected annual reports and profit figures for 120 companies on Nasdaq Copenhagen and tested whether better-looking reports go with higher profit.`,
  howIUsedAI: `ChatGPT wrote the script that collected the reports. Claude wrote the scoring script, in which Gemini looked at up to 20 pages of each report and scored how polished it looks from 1 to 5, using a written definition of "fancy". I ran the regression in Excel and interpreted the result myself.`,
  whatIFound: [
    `One extra point goes with about DKK 989 million more profit (p = 0.007).`,
    `The score explains only 6% of the differences in profit. The other 94% comes from things I did not test.`,
    `This does not mean design creates profit. Company size and industry may explain the link.`,
  ],
},
{
  id: "sycophancy",
  title: `Does AI just tell you what you want to hear?`,
  short: `I repeated tests from four research papers on Gemini.`,
  madeWith: `Claude, Gemini API, Python`,
  course: `AI in Accounting, assignment 3`,
  whatIDid: `I read four research papers about whether AI looks for the truth or for approval, and repeated tests from each one. For two of them I also tested an idea about what makes the problem bigger or smaller.`,
  howIUsedAI: `Here Gemini was the one being tested. Claude helped me design the tests and write the scripts that sent the questions and scored the answers. I ran the tests myself, reviewed the results and compared them with the papers.`,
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
  howIUsedAI: `AI helped me build the site and calculate the answers from the real course files. I came up with the main improvement: the site checks the student's own answer and explains the mistake.`,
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
  madeWith: `ChatGPT, Gemini API, Python, Render, Slack`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I built a website that answers questions about 98 company policies in three ways, so you can compare them. I also made a Slack bot that replies with the matching policy text.`,
  howIUsedAI: `ChatGPT helped me write the code. One method is plain keyword search. In the second, Gemini reads every policy. In the third, the site finds the five closest policies and gives Gemini only those. I tested all three with six questions and chose the third.`,
  whatIFound: [
    `Keyword search was the fastest, but sometimes showed the wrong policy.`,
    `Both AI methods said so when the policies had no answer.`,
    `Looking up five policies first used about 89% fewer tokens and was just as useful. That is from six test questions, so other questions could give a different result.`,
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
  madeWith: `ChatGPT, SQL, Gemini API, Python, Render`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I audited one year of card payments at a university, using a class dataset. I tested the spending rules and looked for signs of fraud with SQL. I also made a website where an auditor can ask questions and search for purchases that are not allowed.`,
  howIUsedAI: `ChatGPT helped me with the SQL queries and the website. I reviewed the results and wrote the conclusions. On the website, Gemini turns a question into a filter and the browser does the calculation, so the AI never produces the numbers.`,
  whatIFound: [
    `93 payments were between $4,900 and $5,000, just under the $5,000 limit. 17 of them were exactly $4,999.`,
    `The first digits of the amounts closely follow Benford's Law, so there is no sign of widespread made-up amounts.`,
    `These payments are leads to follow up, not proof of fraud. Many possible duplicates look like normal repeat charges.`,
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
  madeWith: `ChatGPT, Gemini API, Python`,
  course: `AI in Accounting, assignment 1`,
  whatIDid: `I extracted data from 50 invoices in four ways and compared each result with the correct answers: plain Python, a cheap AI model, an expensive AI model, and a refined method.`,
  howIUsedAI: `ChatGPT helped me write the code. Two Gemini models read the invoices, and the refined method added rules that check the cheap model's amounts. I ran the four methods and compared each one with the correct answers that came with the assignment.`,
  whatIFound: [
    `The expensive model cost about $1.39 for all 50 invoices. The cheap one cost less than $0.10.`,
    `The cheap model plus checking rules was best. It got 94.36% of the invoice-level fields right, such as totals and VAT. That does not mean 94% of the invoices were fully correct.`,
    `Subtotals and VAT were still the hardest parts.`,
  ],
},
];
