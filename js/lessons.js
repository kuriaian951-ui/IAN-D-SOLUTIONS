/* =========================================================
   SAMPLE LESSON LIBRARY
   Each lesson is one block between { }. To add a lesson, copy a block,
   change the text, give it a new unique "id", and save. It appears on
   the site automatically. To remove one, delete its whole block.

   Question types:
     "text"      one typed answer. "answer" lists every accepted form.
     "choice"    pick one option. "correct" is the option number (0 = first).
     "keywords"  typed answer that must mention each group of key words
                 (any one word in each group counts).
     "open"      written work with no automatic marking (e.g. a composition).

   Text answers ignore capital letters, extra spaces, commas in numbers,
   a trailing full stop, %, KES and a leading "x =". "0.50" equals "0.5".
   ========================================================= */

// Helper that draws a stacked fraction:  f(3, 4)  →  3 over 4
const f = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

window.LESSONS = [

  /* ===================== MATHEMATICS ===================== */

  {
    id: "math-g1-addition",
    subject: "math",
    title: "Adding Numbers up to 50",
    grade: "Grade 1",
    summary: "Count on to add small numbers, using objects and tens and ones.",
    objectives: [
      "Add two single-digit numbers.",
      "Add a 2-digit number and a 1-digit number without regrouping.",
      "Use addition in everyday stories."
    ],
    notes: `
      <p><b>To add</b> means to put things together. The sign for add is <b>+</b>.</p>
      <p><b>Count on:</b> start with the bigger number, then count forward.</p>
      <p>To find 6 + 3, start at 6 and count three more: 7, 8, 9.</p>
      <p><b>Tens and ones:</b> in 24 there are 2 tens and 4 ones. To add 3, add it to the ones.</p>
      <div class="callout"><p><b>Parent tip:</b> read the questions aloud and let your child count with bottle tops or beans.</p></div>`,
    examples: [
      { q: `5 + 2`, steps: [`Start at 5.`, `Count two more: 6, 7.`], answer: `7` },
      { q: `24 + 3`, steps: [`Add the ones: 4 + 3 = 7.`, `Keep the 2 tens.`], answer: `27` },
      { q: `Juma has 4 mangoes. He gets 5 more. How many has he now?`, steps: [`Start at 5.`, `Count four more: 6, 7, 8, 9.`], answer: `9 mangoes` }
    ],
    practiceIntro: "Type the number.",
    practice: [
      { type: "text", q: `3 + 4 =`, answer: ["7"], show: "7", explain: `Start at 4 and count three more: 5, 6, 7.` },
      { type: "text", q: `8 + 1 =`, answer: ["9"], show: "9", explain: `One more than 8 is 9.` },
      { type: "text", q: `12 + 5 =`, answer: ["17"], show: "17", explain: `2 ones and 5 ones make 7 ones. Keep the 1 ten.` },
      { type: "text", q: `31 + 6 =`, answer: ["37"], show: "37", explain: `1 one and 6 ones make 7 ones. Keep the 3 tens.` },
      { type: "text", q: `2 + 3 + 4 =`, answer: ["9"], show: "9", explain: `2 + 3 = 5, then 5 + 4 = 9.` },
      { type: "text", q: `Akinyi has 6 pencils. Her friend gives her 2 more. How many pencils does she have?`, answer: ["8"], show: "8", explain: `6 + 2 = 8.` }
    ]
  },

  {
    id: "math-g2-multiplication",
    subject: "math",
    title: "Multiplication as Repeated Addition",
    grade: "Grade 2",
    summary: "See equal groups and turn repeated addition into multiplication.",
    objectives: [
      "Recognise equal groups.",
      "Add the same number again and again.",
      "Write repeated addition as a multiplication sentence."
    ],
    notes: `
      <p><b>Multiplication</b> is a quick way of adding equal groups. The sign is <b>×</b>.</p>
      <p>3 groups of 2 is 2 + 2 + 2 = 6. We write <b>3 × 2 = 6</b>.</p>
      <div class="callout"><p><b>Try it:</b> make equal groups with stones or bottle tops, then count them all.</p></div>`,
    examples: [
      { q: `4 + 4 + 4`, steps: [`There are 3 groups of 4.`, `We write 3 × 4.`, `4, 8, 12.`], answer: `3 × 4 = 12` },
      { q: `5 × 2`, steps: [`This means 5 groups of 2.`, `2 + 2 + 2 + 2 + 2 = 10.`], answer: `10` }
    ],
    practiceIntro: "Choose or type your answer.",
    practice: [
      { type: "choice", q: `Which is the same as 2 + 2 + 2 + 2?`, options: ["4 × 2", "2 × 2", "4 + 2", "8 × 2"], correct: 0, explain: `There are 4 groups of 2.` },
      { type: "text", q: `3 + 3 + 3 =`, answer: ["9"], show: "9", explain: `3 groups of 3 make 9.` },
      { type: "text", q: `4 × 2 =`, answer: ["8"], show: "8", explain: `2 + 2 + 2 + 2 = 8.` },
      { type: "text", q: `5 × 3 =`, answer: ["15"], show: "15", explain: `3, 6, 9, 12, 15.` },
      { type: "text", q: `3 × 10 =`, answer: ["30"], show: "30", explain: `10 + 10 + 10 = 30.` },
      { type: "text", q: `There are 4 plates. Each plate has 3 bananas. How many bananas are there?`, answer: ["12"], show: "12", explain: `4 × 3 = 12.` }
    ]
  },

  {
    id: "math-fractions",
    subject: "math",
    title: "Adding and Subtracting Fractions",
    grade: "Grade 5–6",
    summary: "Find a common denominator, add or subtract, then simplify.",
    objectives: [
      "Find equivalent fractions.",
      "Add and subtract fractions with the same and different denominators.",
      "Simplify answers and write improper fractions as mixed numbers."
    ],
    notes: `
      <p>A fraction has a <b>numerator</b> (the top number, how many parts we have) and a <b>denominator</b> (the bottom number, how many equal parts make the whole).</p>
      <p><b>Same denominators:</b> add or subtract the numerators only. The denominator stays the same.</p>
      <p><b>Different denominators:</b> change the fractions so the denominators match.</p>
      <ol>
        <li>Find the lowest common multiple (LCM) of the denominators.</li>
        <li>Write each fraction as an equivalent fraction with that denominator.</li>
        <li>Add or subtract the numerators.</li>
        <li>Simplify the answer if you can.</li>
      </ol>
      <div class="callout"><p><b>Remember:</b> an equivalent fraction is made by multiplying the numerator and denominator by the same number. ${f(1,2)} = ${f(2,4)} = ${f(3,6)}.</p></div>`,
    examples: [
      { q: `${f(2,7)} + ${f(3,7)}`, steps: [`The denominators are the same, so add the numerators: 2 + 3 = 5.`, `Keep the denominator: 7.`], answer: f(5,7) },
      { q: `${f(1,2)} + ${f(1,3)}`, steps: [`LCM of 2 and 3 is 6.`, `${f(1,2)} = ${f(3,6)} and ${f(1,3)} = ${f(2,6)}.`, `${f(3,6)} + ${f(2,6)} = ${f(5,6)}.`], answer: f(5,6) },
      { q: `${f(3,4)} − ${f(1,6)}`, steps: [`LCM of 4 and 6 is 12.`, `${f(3,4)} = ${f(9,12)} and ${f(1,6)} = ${f(2,12)}.`, `${f(9,12)} − ${f(2,12)} = ${f(7,12)}.`], answer: f(7,12) },
      { q: `${f(5,6)} + ${f(1,3)}`, steps: [`LCM of 6 and 3 is 6.`, `${f(1,3)} = ${f(2,6)}.`, `${f(5,6)} + ${f(2,6)} = ${f(7,6)}. This is an improper fraction (numerator bigger than denominator).`, `${f(7,6)} = 1 ${f(1,6)}.`], answer: `1 ${f(1,6)}` }
    ],
    practiceIntro: "Write fractions with a slash, for example 3/4. Write mixed numbers like 1 3/8.",
    practice: [
      { type: "choice", q: `Which fraction is equivalent to ${f(2,3)}?`, options: [f(4,6), f(3,4), f(2,6), f(6,8)], correct: 0, explain: `Multiply the top and bottom of ${f(2,3)} by 2 to get ${f(4,6)}.` },
      { type: "text", q: `${f(1,2)} + ${f(1,4)} =`, answer: ["3/4"], show: f(3,4), explain: `${f(1,2)} = ${f(2,4)}, so ${f(2,4)} + ${f(1,4)} = ${f(3,4)}.` },
      { type: "text", q: `${f(2,3)} − ${f(1,4)} =`, answer: ["5/12"], show: f(5,12), explain: `LCM of 3 and 4 is 12. ${f(8,12)} − ${f(3,12)} = ${f(5,12)}.` },
      { type: "text", q: `${f(3,5)} + ${f(1,10)} =`, answer: ["7/10"], show: f(7,10), explain: `${f(3,5)} = ${f(6,10)}, so ${f(6,10)} + ${f(1,10)} = ${f(7,10)}.` },
      { type: "text", q: `${f(1,6)} + ${f(1,3)} = (give your answer in its simplest form)`, simplify: true, answer: ["1/2"], show: f(1,2), explain: `${f(1,6)} + ${f(2,6)} = ${f(3,6)}. Divide top and bottom by 3 to simplify: ${f(1,2)}.` },
      { type: "text", q: `Achieng ate ${f(1,4)} of a cake and Brian ate ${f(2,5)} of the same cake. What fraction of the cake did they eat altogether?`, answer: ["13/20"], show: f(13,20), explain: `LCM of 4 and 5 is 20. ${f(5,20)} + ${f(8,20)} = ${f(13,20)}.` },
      { type: "text", q: `${f(3,4)} + ${f(5,8)} = (write as a mixed number)`, answer: ["1 3/8", "11/8"], show: `1 ${f(3,8)}`, explain: `${f(6,8)} + ${f(5,8)} = ${f(11,8)}. Since 11 ÷ 8 = 1 remainder 3, the answer is 1 ${f(3,8)}.` }
    ]
  },

  {
    id: "math-multiplication",
    subject: "math",
    title: "Multiplying Larger Numbers",
    grade: "Grade 4–5",
    summary: "Multiply by 10, 100 and 1 000, then use partitioning for bigger numbers.",
    objectives: [
      "Multiply whole numbers by 10, 100 and 1 000.",
      "Multiply 2-digit and 3-digit numbers by a 1-digit number.",
      "Multiply a 2-digit number by another 2-digit number using partitioning.",
      "Solve simple multiplication word problems."
    ],
    notes: `
      <p><b>Multiplying by 10, 100 or 1 000</b> moves every digit to a bigger place value. Think of adding one, two or three zeros at the end.</p>
      <div class="table-wrap"><table>
        <tr><th>Calculation</th><th>Working</th><th>Answer</th></tr>
        <tr><td>25 × 10</td><td>add one zero</td><td>250</td></tr>
        <tr><td>25 × 100</td><td>add two zeros</td><td>2 500</td></tr>
        <tr><td>25 × 1 000</td><td>add three zeros</td><td>25 000</td></tr>
      </table></div>
      <p><b>Partitioning</b> means splitting a number into tens and ones (or hundreds, tens and ones), multiplying each part, then adding the answers.</p>
      <div class="callout"><p><b>Tip:</b> estimate first. 38 × 6 is a little less than 40 × 6 = 240, so the answer should be a little less than 240.</p></div>`,
    examples: [
      { q: `34 × 10 and 34 × 100`, steps: [`34 × 10 = 340 (digits move one place left).`, `34 × 100 = 3 400 (digits move two places left).`], answer: `340 and 3 400` },
      { q: `46 × 7`, steps: [`Partition 46 into 40 and 6.`, `40 × 7 = 280`, `6 × 7 = 42`, `280 + 42 = 322`], answer: `322` },
      { q: `24 × 13`, steps: [`Partition 13 into 10 and 3.`, `24 × 10 = 240`, `24 × 3 = 72`, `240 + 72 = 312`], answer: `312` },
      { q: `125 × 8`, steps: [`Partition 125 into 100, 20 and 5.`, `100 × 8 = 800`, `20 × 8 = 160`, `5 × 8 = 40`, `800 + 160 + 40 = 1 000`], answer: `1 000` }
    ],
    practiceIntro: "Type just the number. Spaces and commas do not matter.",
    practice: [
      { type: "text", q: `57 × 100 =`, answer: ["5700"], show: "5 700", explain: `Multiplying by 100 adds two zeros: 5 700.` },
      { type: "text", q: `38 × 6 =`, answer: ["228"], show: "228", explain: `30 × 6 = 180 and 8 × 6 = 48. 180 + 48 = 228.` },
      { type: "text", q: `214 × 3 =`, answer: ["642"], show: "642", explain: `200 × 3 = 600, 10 × 3 = 30, 4 × 3 = 12. 600 + 30 + 12 = 642.` },
      { type: "text", q: `45 × 12 =`, answer: ["540"], show: "540", explain: `45 × 10 = 450 and 45 × 2 = 90. 450 + 90 = 540.` },
      { type: "text", q: `23 × 24 =`, answer: ["552"], show: "552", explain: `23 × 20 = 460 and 23 × 4 = 92. 460 + 92 = 552.` },
      { type: "text", q: `Find the missing number: 8 × ___ = 640`, answer: ["80"], show: "80", explain: `8 × 8 = 64, so 8 × 80 = 640.` },
      { type: "text", q: `A baker packs 12 mandazi in each packet. How many mandazi are in 35 packets?`, answer: ["420"], show: "420", explain: `12 × 30 = 360 and 12 × 5 = 60. 360 + 60 = 420.` }
    ]
  },

  {
    id: "math-percentages",
    subject: "math",
    title: "Percentages",
    grade: "Grade 6–7",
    summary: "Connect percentages, fractions and decimals, then find a percentage of an amount.",
    objectives: [
      "Explain that per cent means “out of 100”.",
      "Convert between fractions, decimals and percentages.",
      "Find a percentage of a quantity.",
      "Solve discount, profit and test-score problems."
    ],
    notes: `
      <p><b>Per cent</b> means “out of 100”. The symbol is %. So 25% means 25 out of 100.</p>
      <div class="table-wrap"><table>
        <tr><th>Percentage</th><th>Fraction</th><th>Decimal</th></tr>
        <tr><td>50%</td><td>${f(1,2)}</td><td>0.5</td></tr>
        <tr><td>25%</td><td>${f(1,4)}</td><td>0.25</td></tr>
        <tr><td>10%</td><td>${f(1,10)}</td><td>0.1</td></tr>
        <tr><td>75%</td><td>${f(3,4)}</td><td>0.75</td></tr>
      </table></div>
      <p><b>Fraction to percentage:</b> multiply by 100. <b>Percentage to fraction:</b> write it over 100 and simplify.</p>
      <p><b>Percentage of an amount:</b> write the percentage as a fraction and multiply, or build it from 10% (divide by 10) and 1% (divide by 100).</p>
      <p><b>Discount</b> is the amount taken off a price. New price = old price − discount.</p>`,
    examples: [
      { q: `Write 40% as a simplified fraction.`, steps: [`40% = ${f(40,100)}.`, `Divide top and bottom by 20: ${f(2,5)}.`], answer: f(2,5) },
      { q: `Find 20% of 350.`, steps: [`20% = ${f(20,100)}.`, `${f(20,100)} × 350 = 70.`], answer: `70` },
      { q: `Find 15% of KES 800.`, steps: [`10% of 800 = 80.`, `5% of 800 = 40 (half of 10%).`, `15% = 80 + 40 = 120.`], answer: `KES 120` },
      { q: `A shirt costs KES 1 200. It is sold at a 25% discount. What is the new price?`, steps: [`25% = ${f(1,4)}.`, `Discount = ${f(1,4)} × 1 200 = 300.`, `New price = 1 200 − 300 = 900.`], answer: `KES 900` },
      { q: `Mark scored 36 out of 40 in a test. What is his percentage?`, steps: [`Write as a fraction: ${f(36,40)}.`, `${f(36,40)} × 100 = 90.`], answer: `90%` }
    ],
    practiceIntro: "You can type the % sign or leave it out. For money, type only the number.",
    practice: [
      { type: "text", q: `Write ${f(3,4)} as a percentage.`, answer: ["75"], show: "75%", explain: `${f(3,4)} = 0.75 and 0.75 × 100 = 75%.` },
      { type: "text", q: `Write 0.6 as a percentage.`, answer: ["60"], show: "60%", explain: `0.6 × 100 = 60%.` },
      { type: "text", q: `Find 10% of 450.`, answer: ["45"], show: "45", explain: `10% means divide by 10: 450 ÷ 10 = 45.` },
      { type: "text", q: `Find 35% of 200.`, answer: ["70"], show: "70", explain: `10% of 200 = 20, so 30% = 60. 5% = 10. 60 + 10 = 70.` },
      { type: "text", q: `A book costs KES 500. It is sold at a 20% discount. What is the new price in KES?`, answer: ["400"], show: "KES 400", explain: `20% of 500 = 100. New price = 500 − 100 = 400.` },
      { type: "text", q: `Faith scored 18 out of 25 in a test. What is her percentage?`, answer: ["72"], show: "72%", explain: `${f(18,25)} = ${f(72,100)} = 72%.` },
      { type: "text", q: `A trader buys a bag of rice for KES 2 000 and sells it at a 15% profit. What is the selling price in KES?`, answer: ["2300"], show: "KES 2 300", explain: `15% of 2 000 = 300. Selling price = 2 000 + 300 = 2 300.` }
    ]
  },

  {
    id: "math-algebra",
    subject: "math",
    title: "Introduction to Algebra",
    grade: "Grade 7–8",
    summary: "Use letters for unknown numbers, simplify expressions and solve simple equations.",
    objectives: [
      "Use letters to stand for unknown numbers.",
      "Simplify expressions by collecting like terms.",
      "Substitute a value into an expression.",
      "Solve one-step and two-step equations."
    ],
    notes: `
      <p>In algebra, a <b>letter</b> (a variable) stands for a number we do not know yet. <b>3x</b> means 3 × x.</p>
      <p><b>Like terms</b> have the same letter. We can add or subtract them: 5a + 2a = 7a. We cannot combine unlike terms: 3x + 2y stays as it is.</p>
      <p><b>Substitution</b> means replacing the letter with a number and then working out the answer.</p>
      <p><b>Solving an equation</b> is like a balanced scale. Whatever we do to one side, we must do to the other side.</p>
      <div class="callout"><p><b>Two-step equations:</b> first add or subtract to get the letter term alone, then divide to find the letter.</p></div>`,
    examples: [
      { q: `Simplify 3a + 5a`, steps: [`Both terms have the letter a.`, `3 + 5 = 8, so the answer is 8a.`], answer: `8a` },
      { q: `Simplify 4x + 3y + 2x − y`, steps: [`Collect the x terms: 4x + 2x = 6x.`, `Collect the y terms: 3y − y = 2y.`], answer: `6x + 2y` },
      { q: `If n = 4, find the value of 3n + 2.`, steps: [`Replace n with 4: 3 × 4 + 2.`, `12 + 2 = 14.`], answer: `14` },
      { q: `Solve x + 7 = 15`, steps: [`Subtract 7 from both sides.`, `x = 15 − 7 = 8.`], answer: `x = 8` },
      { q: `Solve 3x − 4 = 11`, steps: [`Add 4 to both sides: 3x = 15.`, `Divide both sides by 3: x = 5.`, `Check: 3 × 5 − 4 = 11 ✓`], answer: `x = 5` }
    ],
    practiceIntro: "For expressions, type like this: 3x + 5y. For equations, you can type just the number or “x = 6”.",
    practice: [
      { type: "text", q: `Simplify 7b + 2b`, answer: ["9b"], show: "9b", explain: `7 + 2 = 9, so 7b + 2b = 9b.` },
      { type: "text", q: `Simplify 5x + 4y − 2x + y`, answer: ["3x+5y", "5y+3x"], show: "3x + 5y", explain: `x terms: 5x − 2x = 3x. y terms: 4y + y = 5y.` },
      { type: "text", q: `If p = 5, find the value of 4p − 3.`, answer: ["17"], show: "17", explain: `4 × 5 − 3 = 20 − 3 = 17.` },
      { type: "text", q: `Solve y − 9 = 12`, answer: ["21"], show: "y = 21", explain: `Add 9 to both sides: y = 12 + 9 = 21.` },
      { type: "text", q: `Solve 2x + 5 = 17`, answer: ["6"], show: "x = 6", explain: `Subtract 5: 2x = 12. Divide by 2: x = 6.` },
      { type: "text", q: `Solve 3m − 4 = 17`, answer: ["7"], show: "m = 7", explain: `Add 4: 3m = 21. Divide by 3: m = 7.` },
      { type: "text", q: `I think of a number, multiply it by 4 and subtract 2. The answer is 30. What is my number?`, answer: ["8"], show: "8", explain: `Let the number be n. 4n − 2 = 30, so 4n = 32 and n = 8.` }
    ]
  },

  {
    id: "math-word-problems",
    subject: "math",
    title: "Solving Word Problems",
    grade: "Grade 4–6",
    summary: "A four-step method for turning a story into a number sentence.",
    objectives: [
      "Identify what a word problem is asking.",
      "Choose the correct operation or operations.",
      "Solve multi-step problems involving money, time and measurement.",
      "Check whether an answer makes sense."
    ],
    notes: `
      <p>Use the <b>R-P-S-C</b> method every time:</p>
      <ol>
        <li><b>Read</b> the problem twice. Underline the numbers and the question.</li>
        <li><b>Plan</b>: decide which operations to use and in which order.</li>
        <li><b>Solve</b>: write the number sentence and work it out.</li>
        <li><b>Check</b>: does the answer make sense? Did you include the units?</li>
      </ol>
      <div class="table-wrap"><table>
        <tr><th>Clue words</th><th>Usually means</th></tr>
        <tr><td>altogether, total, sum, in all</td><td>add (+)</td></tr>
        <tr><td>left, change, difference, how many more</td><td>subtract (−)</td></tr>
        <tr><td>each, every, groups of, times</td><td>multiply (×)</td></tr>
        <tr><td>share equally, per, split into</td><td>divide (÷)</td></tr>
      </table></div>
      <p>Clue words help, but always think about the story, because some problems need more than one step.</p>`,
    examples: [
      { q: `Wanjiku has KES 500. She buys 3 exercise books at KES 85 each. How much change does she get?`, steps: [`Cost of books: 3 × 85 = 255.`, `Change: 500 − 255 = 245.`, `Check: 255 + 245 = 500 ✓`], answer: `KES 245` },
      { q: `A school has 4 full buses with 45 learners in each. One more bus has 28 learners. How many learners are there in all?`, steps: [`Learners in full buses: 4 × 45 = 180.`, `Add the last bus: 180 + 28 = 208.`], answer: `208 learners` },
      { q: `A rectangular garden is 12 m long and 8 m wide. What length of fence is needed to go all the way around it?`, steps: [`Fencing all the way round means perimeter.`, `Perimeter = 2 × (12 + 8) = 2 × 20 = 40.`], answer: `40 m` }
    ],
    practiceIntro: "Type just the number unless the question asks for something else.",
    practice: [
      { type: "text", q: `A farmer collects 8 trays of eggs. Each tray holds 30 eggs. He sells 175 eggs. How many eggs are left?`, answer: ["65"], show: "65 eggs", explain: `8 × 30 = 240 eggs. 240 − 175 = 65.` },
      { type: "text", q: `Amina buys 2 kg of sugar at KES 160 per kg and 3 loaves of bread at KES 60 each. How much does she spend in total (KES)?`, answer: ["500"], show: "KES 500", explain: `Sugar: 2 × 160 = 320. Bread: 3 × 60 = 180. Total: 320 + 180 = 500.` },
      { type: "text", q: `A tank holds 240 litres when full. It is ${f(3,4)} full. How many litres of water are in the tank?`, answer: ["180"], show: "180 litres", explain: `${f(3,4)} of 240: 240 ÷ 4 = 60, then 60 × 3 = 180.` },
      { type: "text", q: `The ages of three brothers add up to 36 years. The eldest is 15 and the middle one is 12. How old is the youngest?`, answer: ["9"], show: "9 years", explain: `15 + 12 = 27. 36 − 27 = 9.` },
      { type: "choice", q: `A lesson starts at 8:40 a.m. and lasts 1 hour 35 minutes. What time does it end?`, options: ["10:05 a.m.", "10:15 a.m.", "10:25 a.m.", "9:75 a.m."], correct: 1, explain: `8:40 + 1 hour = 9:40. Then 9:40 + 35 minutes = 10:15 a.m. (20 minutes gets us to 10:00, and 15 more makes 10:15).` },
      { type: "text", q: `Hamisi cycles 12 km each day for 5 days and then 9 km on Saturday. How many kilometres does he cycle in total?`, answer: ["69"], show: "69 km", explain: `12 × 5 = 60. 60 + 9 = 69.` }
    ]
  },

  {
    id: "math-g9-indices",
    subject: "math",
    title: "Laws of Indices",
    grade: "Grade 9",
    summary: "Multiply, divide and raise powers, including zero and negative indices.",
    objectives: [
      "Write repeated multiplication in index form.",
      "Apply the multiplication, division and power laws of indices.",
      "Evaluate zero and negative indices.",
      "Solve simple equations involving indices."
    ],
    notes: `
      <p>In 2<sup>5</sup>, the number 2 is the <b>base</b> and 5 is the <b>index</b> (power). It means 2 × 2 × 2 × 2 × 2 = 32.</p>
      <div class="table-wrap"><table>
        <tr><th>Law</th><th>Rule</th><th>Example</th></tr>
        <tr><td>Multiplying</td><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>3<sup>2</sup> × 3<sup>4</sup> = 3<sup>6</sup></td></tr>
        <tr><td>Dividing</td><td>a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></td><td>5<sup>7</sup> ÷ 5<sup>4</sup> = 5<sup>3</sup></td></tr>
        <tr><td>Power of a power</td><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></td><td>(2<sup>3</sup>)<sup>2</sup> = 2<sup>6</sup></td></tr>
        <tr><td>Zero index</td><td>a<sup>0</sup> = 1</td><td>7<sup>0</sup> = 1</td></tr>
        <tr><td>Negative index</td><td>a<sup>−n</sup> = ${f(1, "a<sup>n</sup>")}</td><td>2<sup>−3</sup> = ${f(1,8)}</td></tr>
      </table></div>
      <div class="callout"><p><b>Watch out:</b> the multiplying and dividing laws work only when the <b>bases are the same</b>. In the zero and negative index rules, a is not 0.</p></div>`,
    examples: [
      { q: `2<sup>3</sup> × 2<sup>4</sup>`, steps: [`Same base, so add the indices: 3 + 4 = 7.`, `2<sup>7</sup> = 128.`], answer: `128` },
      { q: `10<sup>6</sup> ÷ 10<sup>4</sup>`, steps: [`Subtract the indices: 6 − 4 = 2.`, `10<sup>2</sup> = 100.`], answer: `100` },
      { q: `Solve 3<sup>x</sup> = 81`, steps: [`81 = 3 × 3 × 3 × 3 = 3<sup>4</sup>.`, `The bases are equal, so the indices are equal.`], answer: `x = 4` }
    ],
    practiceIntro: "Type fractions with a slash, for example 1/8.",
    practice: [
      { type: "choice", q: `Simplify a<sup>5</sup> × a<sup>3</sup>`, options: ["a<sup>15</sup>", "a<sup>8</sup>", "a<sup>2</sup>", "2a<sup>8</sup>"], correct: 1, explain: `Add the indices: 5 + 3 = 8.` },
      { type: "text", q: `Evaluate 5<sup>9</sup> ÷ 5<sup>7</sup>`, answer: ["25"], show: "25", explain: `5<sup>9−7</sup> = 5<sup>2</sup> = 25.` },
      { type: "text", q: `Evaluate (2<sup>2</sup>)<sup>3</sup>`, answer: ["64"], show: "64", explain: `2<sup>2×3</sup> = 2<sup>6</sup> = 64.` },
      { type: "text", q: `Evaluate 9<sup>0</sup> + 4<sup>2</sup>`, answer: ["17"], show: "17", explain: `9<sup>0</sup> = 1 and 4<sup>2</sup> = 16. 1 + 16 = 17.` },
      { type: "text", q: `Evaluate 4<sup>−2</sup> as a fraction.`, answer: ["1/16"], show: f(1,16), explain: `4<sup>−2</sup> = ${f(1, "4<sup>2</sup>")} = ${f(1,16)}.` },
      { type: "text", q: `Solve 2<sup>x</sup> = 32`, answer: ["5"], show: "x = 5", explain: `32 = 2<sup>5</sup>, so x = 5.` }
    ]
  },

  /* ===================== ENGLISH ===================== */

  {
    id: "eng-g1-plurals",
    subject: "english",
    title: "One and Many",
    grade: "Grade 1",
    summary: "Add -s or -es to show more than one.",
    objectives: [
      "Tell the difference between one and many.",
      "Add -s to make most words mean more than one.",
      "Add -es to words ending in s, x, ch or sh."
    ],
    notes: `
      <p><b>One</b> thing: a cup. <b>Many</b> things: cups.</p>
      <p>For most words, add <b>-s</b>: <i>book → books</i>.</p>
      <p>For words ending in <b>s, x, ch, sh</b>, add <b>-es</b>: <i>box → boxes</i>.</p>
      <div class="callout"><p><b>Parent tip:</b> point at things at home and ask, “One or many?”</p></div>`,
    examples: [
      { q: `One dog, two ___`, steps: [`Add s to dog.`], answer: `dogs` },
      { q: `One brush, three ___`, steps: [`Brush ends in sh, so add es.`], answer: `brushes` }
    ],
    practiceIntro: "Choose or type one word.",
    practice: [
      { type: "text", q: `One cat, two ___`, answer: ["cats"], show: "cats", explain: `Add s.` },
      { type: "text", q: `One pen, five ___`, answer: ["pens"], show: "pens", explain: `Add s.` },
      { type: "choice", q: `One box, two ___`, options: ["boxs", "boxes", "box"], correct: 1, explain: `Box ends in x, so add es.` },
      { type: "choice", q: `Which word means more than one?`, options: ["cup", "chair", "trees"], correct: 2, explain: `Trees has s, so it means many.` },
      { type: "text", q: `One bus, two ___`, answer: ["buses"], show: "buses", explain: `Bus ends in s, so add es.` },
      { type: "choice", q: `Which is correct?`, options: ["I have two hand.", "I have two hands.", "I have two handes."], correct: 1, explain: `Two means many, and we add s to hand.` }
    ]
  },

  {
    id: "eng-g2-was-were",
    subject: "english",
    title: "Was and Were",
    grade: "Grade 2",
    summary: "Talk about the past using was for one and were for many.",
    objectives: [
      "Use “was” and “were” to talk about the past.",
      "Choose “was” for one person or thing.",
      "Choose “were” for more than one, and with “you”."
    ],
    notes: `
      <p>We use <b>was</b> and <b>were</b> to talk about what has already happened.</p>
      <div class="table-wrap"><table>
        <tr><th>was</th><th>were</th></tr>
        <tr><td>I, he, she, it</td><td>we, you, they</td></tr>
        <tr><td>The goat was hungry.</td><td>The goats were hungry.</td></tr>
      </table></div>`,
    examples: [
      { q: `Today I <b>am</b> at home. Yesterday I ___ at school.`, steps: [`Yesterday is in the past.`, `With “I” we use “was”.`], answer: `I was at school.` },
      { q: `The boys ___ happy.`, steps: [`“The boys” means more than one.`], answer: `The boys were happy.` }
    ],
    practiceIntro: "Type was or were.",
    practice: [
      { type: "text", q: `She ___ in the garden.`, answer: ["was"], show: "was", explain: `She is one person.` },
      { type: "text", q: `We ___ at the market.`, answer: ["were"], show: "were", explain: `We means more than one.` },
      { type: "text", q: `The cow ___ in the shed.`, answer: ["was"], show: "was", explain: `One cow.` },
      { type: "text", q: `The hens ___ eating maize.`, answer: ["were"], show: "were", explain: `Hens means many.` },
      { type: "text", q: `You ___ very helpful yesterday.`, answer: ["were"], show: "were", explain: `We always use “were” with “you”.` },
      { type: "choice", q: `Which sentence is correct?`, options: ["They was late.", "They were late.", "He were late."], correct: 1, explain: `They takes were; he takes was.` }
    ]
  },

  {
    id: "eng-nouns-verbs",
    subject: "english",
    title: "Nouns and Verbs",
    grade: "Grade 3–4",
    summary: "Spot the naming words and the doing words in a sentence.",
    objectives: [
      "Identify common, proper and collective nouns.",
      "Identify action verbs and being verbs in a sentence.",
      "Use capital letters correctly for proper nouns."
    ],
    notes: `
      <p>A <b>noun</b> is a word that names a person, place, animal or thing.</p>
      <ul>
        <li><b>Common nouns</b> name things in general: <i>girl, city, book, goat</i>.</li>
        <li><b>Proper nouns</b> name a particular person or place and start with a <b>capital letter</b>: <i>Wanjiru, Nairobi, Kenya</i>.</li>
        <li><b>Collective nouns</b> name a group: a <i>flock</i> of birds, a <i>herd</i> of cattle, a <i>swarm</i> of bees.</li>
      </ul>
      <p>A <b>verb</b> is a word that tells what someone or something <b>does</b> or <b>is</b>.</p>
      <ul>
        <li><b>Action verbs</b>: <i>run, write, laugh, cook</i>.</li>
        <li><b>Being verbs</b>: <i>is, am, are, was, were</i>.</li>
      </ul>
      <div class="callout"><p><b>Test it:</b> if you can put “the” or “a” in front of the word and it makes sense, it is probably a noun. If you can say “I ___” or “they ___”, it is probably a verb.</p></div>`,
    examples: [
      { q: `The girl kicked the ball.`, steps: [`Nouns: <b>girl</b>, <b>ball</b> (a person and a thing).`, `Verb: <b>kicked</b> (the action).`], answer: `Nouns: girl, ball. Verb: kicked.` },
      { q: `Nairobi is a big city.`, steps: [`Nouns: <b>Nairobi</b> (proper noun, capital letter) and <b>city</b> (common noun).`, `Verb: <b>is</b> (a being verb).`], answer: `Nouns: Nairobi, city. Verb: is.` },
      { q: `Our teacher reads stories every morning.`, steps: [`Nouns: <b>teacher</b>, <b>stories</b>, <b>morning</b>.`, `Verb: <b>reads</b>.`], answer: `Nouns: teacher, stories, morning. Verb: reads.` }
    ],
    practiceIntro: "Choose an answer or type one word.",
    practice: [
      { type: "choice", q: `Which word is a noun in this sentence? <i>The children sang happily.</i>`, options: ["children", "sang", "happily", "the"], correct: 0, explain: `“Children” names people. “Sang” is a verb, “happily” tells how, and “the” is a small joining word.` },
      { type: "choice", q: `Which word is a verb in this sentence? <i>The lion roared loudly.</i>`, options: ["The", "lion", "roared", "loudly"], correct: 2, explain: `“Roared” is the action the lion did.` },
      { type: "text", q: `Write the proper noun in this sentence: <i>We visited Mombasa during the holidays.</i>`, answer: ["mombasa"], show: "Mombasa", explain: `Mombasa is the name of a particular place and begins with a capital letter.` },
      { type: "text", q: `Write the verb in this sentence: <i>Our dog digs a hole.</i>`, answer: ["digs"], show: "digs", explain: `“Digs” tells what the dog does.` },
      { type: "text", q: `Complete with a collective noun: a ___ of cattle.`, answer: ["herd"], show: "herd", explain: `A group of cattle is a herd.` },
      { type: "choice", q: `Which sentence is written correctly?`, options: ["we went to kisumu by bus.", "We went to Kisumu by bus.", "We went to kisumu by Bus.", "we went to Kisumu by bus."], correct: 1, explain: `A sentence begins with a capital letter, and Kisumu is a proper noun so it needs one too. “Bus” is a common noun, so it stays small.` }
    ]
  },

  {
    id: "eng-tenses",
    subject: "english",
    title: "Verb Tenses",
    grade: "Grade 4–6",
    summary: "Present, past and future, plus common irregular verbs.",
    objectives: [
      "Identify the simple present, simple past, simple future and present continuous tenses.",
      "Change a sentence from one tense to another.",
      "Use common irregular past tense verbs correctly."
    ],
    notes: `
      <p>The <b>tense</b> of a verb tells us <b>when</b> something happens.</p>
      <div class="table-wrap"><table>
        <tr><th>Tense</th><th>Used for</th><th>Example</th></tr>
        <tr><td>Simple present</td><td>habits and facts</td><td>She walks to school.</td></tr>
        <tr><td>Simple past</td><td>finished actions</td><td>She walked to school yesterday.</td></tr>
        <tr><td>Simple future</td><td>things that will happen</td><td>She will walk to school tomorrow.</td></tr>
        <tr><td>Present continuous</td><td>happening now</td><td>She is walking to school.</td></tr>
      </table></div>
      <p>Most verbs add <b>-ed</b> in the past tense (walk → walked). <b>Irregular verbs</b> change in other ways and must be learnt:</p>
      <div class="table-wrap"><table>
        <tr><th>Present</th><th>Past</th><th>Present</th><th>Past</th></tr>
        <tr><td>go</td><td>went</td><td>buy</td><td>bought</td></tr>
        <tr><td>eat</td><td>ate</td><td>see</td><td>saw</td></tr>
        <tr><td>write</td><td>wrote</td><td>run</td><td>ran</td></tr>
      </table></div>
      <div class="callout"><p><b>Watch out:</b> never write “goed”, “runned” or “writed”. Use went, ran and wrote.</p></div>`,
    examples: [
      { q: `Which tense? <i>Tom plays football every Saturday.</i>`, steps: [`“Plays” is happening as a habit, every Saturday.`], answer: `Simple present` },
      { q: `Change to the past tense: <i>I eat rice for lunch.</i>`, steps: [`“Eat” is irregular. Its past tense is “ate”.`], answer: `I ate rice for lunch.` },
      { q: `Which tense? <i>They are reading now.</i>`, steps: [`“Are reading” shows the action is happening at this moment.`], answer: `Present continuous` },
      { q: `Change to the future: <i>She sings in the choir.</i>`, steps: [`Put “will” before the base verb.`], answer: `She will sing in the choir.` }
    ],
    practiceIntro: "Type your answers in full where asked.",
    practice: [
      { type: "text", q: `Write the past tense of the verb <b>buy</b>.`, answer: ["bought"], show: "bought", explain: `“Buy” is irregular: buy → bought.` },
      { type: "text", q: `Complete the sentence with the correct form of the verb: <i>Yesterday, we ___ (go) to the market.</i>`, answer: ["went"], show: "went", explain: `“Yesterday” tells us it is in the past. Go → went.` },
      { type: "choice", q: `Which tense is this sentence? <i>She will visit her grandmother tomorrow.</i>`, options: ["Simple present", "Simple past", "Simple future", "Present continuous"], correct: 2, explain: `“Will visit” and “tomorrow” show it has not happened yet.` },
      { type: "text", q: `Complete the sentence: <i>Look! The children ___ (play) in the field.</i> (Use the present continuous.)`, answer: ["are playing"], show: "are playing", explain: `“Look!” tells us the action is happening now, so we use “are” plus the “-ing” form.` },
      { type: "text", q: `Change this sentence to the future tense: <i>I write a letter.</i>`, answer: ["i will write a letter", "i shall write a letter"], show: "I will write a letter.", explain: `Put “will” before the base verb “write”.` },
      { type: "choice", q: `Which sentence is correct?`, options: ["She writed a poem.", "She wrote a poem.", "She written a poem.", "She writes a poem yesterday."], correct: 1, explain: `“Write” is irregular: write → wrote. “Yesterday” also needs a past tense verb.` },
      { type: "text", q: `Change this sentence to the past tense: <i>The farmer sees a snake.</i>`, answer: ["the farmer saw a snake"], show: "The farmer saw a snake.", explain: `“See” is irregular: see → saw.` }
    ]
  },

  {
    id: "eng-comprehension",
    subject: "english",
    title: "Reading Comprehension",
    grade: "Grade 5–6",
    summary: "Read a passage closely and answer questions using evidence from the text.",
    objectives: [
      "Read a short passage and find information stated in it.",
      "Use clues in the text to work out things that are not stated directly.",
      "Answer in full, using words from the passage as evidence."
    ],
    notes: `
      <p>Good readers do three things: <b>read twice</b>, <b>underline key words</b> in the question, and <b>go back to the passage</b> to find the evidence.</p>
      <p>There are three common kinds of question:</p>
      <ul>
        <li><b>Literal</b>: the answer is written in the text. Find it and copy the key words.</li>
        <li><b>Inference</b>: the answer is not stated. Use the clues to work it out.</li>
        <li><b>Vocabulary</b>: use the words around an unknown word to work out its meaning.</li>
      </ul>
      <p>Practise with this tiny passage first:</p>
      <div class="passage"><p>Njeri closed her umbrella and shook off the rain. Her shoes were soaked, so she left them by the door.</p></div>`,
    examples: [
      { q: `<b>Literal:</b> What did Njeri do with her shoes?`, steps: [`Find the word “shoes” in the passage.`, `The text says she “left them by the door”.`], answer: `She left them by the door.` },
      { q: `<b>Inference:</b> What was the weather like?`, steps: [`The weather is not named directly.`, `Clues: she closed her umbrella, shook off the rain, and her shoes were soaked.`], answer: `It was rainy.` },
      { q: `<b>Vocabulary:</b> What does “soaked” mean?`, steps: [`Look at the clues: it was raining and her shoes needed to be left at the door.`], answer: `Very wet.` }
    ],
    passageTitle: "Amani's Garden",
    passage: `
      <p>Amani lives with his grandmother in a small village near Nyeri. Behind their house is a vegetable garden that he plants every year during the long rains. This year, he planted sukuma wiki, tomatoes and onions. Every morning before school, Amani carries two buckets of water from the stream to the garden.</p>
      <p>One Saturday, he noticed that the leaves of his tomato plants had turned yellow and some were full of tiny holes. “Something is eating my plants,” he told his grandmother. She smiled and showed him how to mix water with a little soap and spray the leaves to chase the insects away. A week later, the plants looked green and healthy again.</p>
      <p>By the end of the season, Amani had so many vegetables that he shared some with two neighbours and still sold a basket at the market. With the money, he bought a new exercise book and a pencil for each of his two younger cousins.</p>`,
    practiceIntro: "Read “Amani's Garden” above, then answer the questions.",
    practice: [
      { type: "choice", q: `Where does Amani live?`, options: ["In Nairobi", "In a village near Nyeri", "Beside a lake", "In Mombasa"], correct: 1, explain: `The first sentence says he lives “in a small village near Nyeri”.` },
      { type: "choice", q: `What does Amani do every morning before school?`, options: ["Sells vegetables at the market", "Sprays his plants with soapy water", "Carries water from the stream to the garden", "Helps his cousins with homework"], correct: 2, explain: `The first paragraph says he “carries two buckets of water from the stream to the garden”.` },
      { type: "keywords", q: `Name the three vegetables Amani planted.`, keywords: [["sukuma", "kale"], ["tomato"], ["onion"]], show: "Sukuma wiki, tomatoes and onions", explain: `The sentence “he planted sukuma wiki, tomatoes and onions” gives all three.` },
      { type: "choice", q: `Why did Amani's grandmother tell him to spray the leaves with soapy water?`, options: ["To make the tomatoes grow bigger", "To chase away the insects", "To water the plants", "To change the colour of the leaves"], correct: 1, explain: `She showed him how to spray the leaves “to chase the insects away”.` },
      { type: "choice", q: `Which word best describes Amani?`, options: ["Lazy", "Careless", "Hardworking", "Selfish"], correct: 2, explain: `He plants a garden, carries water every morning, solves the problem with his plants, and shares what he grows. These are clues that he is hardworking (and generous).` },
      { type: "keywords", q: `What did Amani buy with the money from selling vegetables?`, keywords: [["book"], ["pencil"]], show: "A new exercise book and a pencil for each of his two younger cousins", explain: `The last sentence says he bought “a new exercise book and a pencil for each of his two younger cousins”.` }
    ]
  },

  {
    id: "eng-grammar",
    subject: "english",
    title: "Grammar: Subject–Verb Agreement",
    grade: "Grade 5–7",
    summary: "Make the verb match the subject: is or are, has or have, runs or run.",
    objectives: [
      "Identify the subject of a sentence.",
      "Choose the verb form that agrees with a singular or plural subject.",
      "Correct sentences that contain agreement mistakes."
    ],
    notes: `
      <p>The <b>subject</b> is who or what the sentence is about. The <b>verb</b> must agree with it: a singular subject takes a singular verb, and a plural subject takes a plural verb.</p>
      <div class="table-wrap"><table>
        <tr><th>Singular subject</th><th>Plural subject</th></tr>
        <tr><td>The boy <b>runs</b>.</td><td>The boys <b>run</b>.</td></tr>
        <tr><td>She <b>is</b> tired.</td><td>They <b>are</b> tired.</td></tr>
        <tr><td>He <b>has</b> a pen.</td><td>We <b>have</b> pens.</td></tr>
        <tr><td>It <b>does</b> not work.</td><td>They <b>do</b> not work.</td></tr>
      </table></div>
      <ul>
        <li>With <i>I</i>, <i>you</i>, <i>we</i> and <i>they</i>, the present tense verb has no -s (except: <i>I am</i>).</li>
        <li><b>Two subjects joined by “and”</b> take a plural verb: <i>Wambui and Kevin <b>are</b> friends.</i></li>
        <li>Words that come <b>between</b> the subject and verb do not change it: <i>The box <u>of books</u> <b>is</b> heavy.</i> The subject is “box”.</li>
      </ul>`,
    examples: [
      { q: `The girl (sing / sings) well.`, steps: [`“The girl” is one person, so it is singular.`, `Singular present tense verbs usually end in -s.`], answer: `The girl sings well.` },
      { q: `My friends (is / are) coming.`, steps: [`“Friends” is plural, so use “are”.`], answer: `My friends are coming.` },
      { q: `The box of books (is / are) heavy.`, steps: [`The subject is “box”, not “books”.`, `“Box” is singular, so use “is”.`], answer: `The box of books is heavy.` }
    ],
    practiceIntro: "Choose the correct answer or type it.",
    practice: [
      { type: "choice", q: `Our teacher ___ us a story every Friday.`, options: ["tell", "tells"], correct: 1, explain: `“Our teacher” is singular, so the verb takes -s: tells.` },
      { type: "choice", q: `The children ___ playing outside.`, options: ["is", "are"], correct: 1, explain: `“Children” is plural, so use “are”.` },
      { type: "text", q: `She ___ a new bag. (has / have)`, answer: ["has"], show: "has", explain: `“She” is singular, so use “has”.` },
      { type: "text", q: `The bag of oranges ___ on the table. (is / are)`, answer: ["is"], show: "is", explain: `The subject is “bag” (singular), not “oranges”.` },
      { type: "text", q: `Wambui and Kevin ___ in Grade 6. (is / are)`, answer: ["are"], show: "are", explain: `Two subjects joined by “and” are plural.` },
      { type: "text", q: `Correct this sentence: <i>The dogs barks at night.</i>`, answer: ["the dogs bark at night"], show: "The dogs bark at night.", explain: `“Dogs” is plural, so the verb is “bark”, with no -s.` },
      { type: "choice", q: `Which sentence is correct?`, options: ["He don't like milk.", "He doesn't like milk.", "He not like milk.", "He didn't likes milk."], correct: 1, explain: `“He” is singular, so we use “doesn't”. After “doesn't” the main verb has no -s.` }
    ]
  },

  {
    id: "eng-composition",
    subject: "english",
    title: "Composition Writing: Narratives",
    grade: "Grade 5–8",
    summary: "Plan a story, write a strong opening, and show rather than tell.",
    objectives: [
      "Plan a story with a beginning, middle and end.",
      "Write an interesting opening sentence.",
      "Show feelings and scenes using details instead of simply telling.",
      "Organise ideas into paragraphs and check the finished work."
    ],
    notes: `
      <p>A <b>narrative composition</b> tells a story. Good writers plan before they write.</p>
      <ol>
        <li><b>Plan:</b> Who is in the story? Where and when does it happen? What problem or exciting event occurs? How does it end?</li>
        <li><b>Beginning:</b> introduce the character and the setting with a strong opening sentence.</li>
        <li><b>Middle:</b> describe the main event in the order it happened. Use linking words such as <i>first, next, then, after that, finally</i>.</li>
        <li><b>End:</b> show how the story finishes and how the character feels.</li>
        <li><b>Check:</b> read it again for spelling, capital letters, full stops and sense.</li>
      </ol>
      <p><b>Start a new paragraph</b> when you move to a new idea, time, place or speaker.</p>
      <div class="callout"><p><b>Show, don't tell.</b> Instead of saying how something was, let the reader see, hear, smell or feel it.</p></div>`,
    examples: [
      { q: `<b>Telling:</b> The market was busy. <br><b>Show it instead.</b>`, steps: [`Add what you can hear, see and smell.`], answer: `Traders shouted their prices over the clatter of buckets while the smell of roasted maize drifted past.` },
      { q: `<b>Telling:</b> Mary was scared. <br><b>Show it instead.</b>`, steps: [`Describe what her body did.`], answer: `Mary's hands trembled as she pushed open the creaking door.` },
      { q: `<b>Weak opening:</b> I am going to tell you about my trip. <br><b>Better opening?</b>`, steps: [`Start in the middle of the moment, with a detail that makes the reader curious.`], answer: `The alarm had not even rung when I heard Mum calling, “Wake up, the bus leaves in an hour!”` }
    ],
    practiceIntro: "Answer the first four questions, then write your own composition. Your composition is not marked automatically, so use the self-check list.",
    practice: [
      { type: "choice", q: `Choose the best linking word to complete this: <i>First, we packed our bags. ______, we climbed into the car. Finally, we set off.</i>`, options: ["However", "Next", "Because", "Although"], correct: 1, explain: `“Next” fits between “First” and “Finally” and shows the order of events.` },
      { type: "choice", q: `Which sentence <b>shows</b> rather than tells?`, options: ["Mary was very scared.", "Mary was frightened of the dark.", "Mary's hands trembled as she pushed open the creaking door.", "Mary felt afraid."], correct: 2, explain: `The trembling hands and creaking door let the reader see and hear the fear.` },
      { type: "choice", q: `Which is the best opening for a story about a storm?`, options: ["This is a story about a storm.", "The first drop of rain hit the tin roof like a stone, and then the sky opened.", "Once upon a time there was a storm.", "I will now tell you about a storm."], correct: 1, explain: `It starts in the action with a vivid detail, which makes the reader want to continue.` },
      { type: "choice", q: `When should you start a new paragraph?`, options: ["After every sentence", "When you move to a new idea, time, place or speaker", "Only at the end of the story", "Never"], correct: 1, explain: `Paragraphs group related sentences. A new idea, time, place or speaker means a new paragraph.` },
      { type: "open", q: `Write a composition of 120–150 words titled <b>“A Day I Will Never Forget”</b>. Plan first: who, where, what happens, how it ends.`,
        checklist: [
          "My story has a beginning, a middle and an end.",
          "My opening sentence makes the reader curious.",
          "I showed at least one feeling using details instead of just naming it.",
          "I used linking words such as first, then, next, finally.",
          "I started a new paragraph for each new idea or part of the story.",
          "Every sentence begins with a capital letter and ends with punctuation.",
          "I read it again and corrected spelling mistakes."
        ],
        explain: `See the marking guide below for a rubric and a model answer.` }
    ],
    guideExtra: `
      <h4>Composition marking guide (20 marks)</h4>
      <table>
        <tr><th>Area</th><th>Marks</th><th>What to look for</th></tr>
        <tr><td>Content and ideas</td><td>6</td><td>Stays on the title; a clear event; interesting details.</td></tr>
        <tr><td>Organisation</td><td>5</td><td>Beginning, middle and end; paragraphs; linking words.</td></tr>
        <tr><td>Language and vocabulary</td><td>5</td><td>Varied sentences; descriptive words; showing, not just telling.</td></tr>
        <tr><td>Spelling, punctuation and grammar</td><td>4</td><td>Capital letters, full stops, tenses and agreement are correct.</td></tr>
      </table>
      <h4>Model composition: A Day I Will Never Forget</h4>
      <p>The morning of my first school trip began before the sun had properly risen. I woke to the sound of Mum humming in the kitchen and the smell of warm chapati drifting down the corridor. My bag was already packed, but I checked it three times anyway.</p>
      <p>At school, the whole class climbed into a rattling green bus. We sang all the way to the museum, and Mr Otieno pretended to cover his ears. Inside, I stood face to face with the skeleton of a giant elephant. My heart thumped and I could not say a word.</p>
      <p>On the ride home, I was tired but smiling. I knew then that I would remember that day for the rest of my life.</p>`
  },

  {
    id: "eng-g9-reported-speech",
    subject: "english",
    title: "Direct and Indirect Speech",
    grade: "Grade 9",
    summary: "Report what someone said, changing tense, pronouns and time words.",
    objectives: [
      "Distinguish between direct and indirect speech.",
      "Change tenses, pronouns and time expressions when reporting.",
      "Report statements and questions accurately."
    ],
    notes: `
      <p><b>Direct speech</b> gives the exact words in quotation marks: <i>Asha said, “I am tired.”</i></p>
      <p><b>Indirect (reported) speech</b> reports the meaning: <i>Asha said that she was tired.</i></p>
      <p>When the reporting verb is in the past (said, asked), we usually move the tense back:</p>
      <div class="table-wrap"><table>
        <tr><th>Direct</th><th>Indirect</th></tr>
        <tr><td>am / is</td><td>was</td></tr>
        <tr><td>write</td><td>wrote</td></tr>
        <tr><td>wrote / have written</td><td>had written</td></tr>
        <tr><td>will</td><td>would</td></tr>
        <tr><td>can</td><td>could</td></tr>
        <tr><td>today</td><td>that day</td></tr>
        <tr><td>tomorrow</td><td>the next day</td></tr>
        <tr><td>yesterday</td><td>the day before</td></tr>
      </table></div>
      <div class="callout"><p><b>Questions:</b> use statement word order and no question mark. <i>“Where do you live?”</i> becomes <i>He asked where I lived.</i></p></div>`,
    examples: [
      { q: `Juma said, “I will call you tomorrow.” (spoken to me)`, steps: [`“will” becomes “would”.`, `“I” becomes “he” and “you” becomes “me”.`, `“tomorrow” becomes “the next day”.`], answer: `Juma said that he would call me the next day.` },
      { q: `The teacher asked, “Have you finished?” (spoken to the class)`, steps: [`A yes/no question uses “if” or “whether”.`, `“have finished” becomes “had finished”.`], answer: `The teacher asked the class if they had finished.` }
    ],
    practiceIntro: "Choose the correct answer or complete the sentence.",
    practice: [
      { type: "choice", q: `Mary said, “I am reading.”`, options: ["Mary said that I am reading.", "Mary said that she was reading.", "Mary said that she is read.", "Mary said that she had read."], correct: 1, explain: `“I” becomes “she” and “am reading” becomes “was reading”.` },
      { type: "text", q: `Complete: Peter said, “I can swim.” → Peter said that he ___ swim.`, answer: ["could"], show: "could", explain: `“can” becomes “could”.` },
      { type: "text", q: `Complete: She said, “We will travel.” → She said that they ___ travel.`, answer: ["would"], show: "would", explain: `“will” becomes “would”.` },
      { type: "text", q: `Complete: Ali said, “I lost my pen.” → Ali said that he ___ his pen.`, answer: ["had lost"], show: "had lost", explain: `The simple past moves back to the past perfect.` },
      { type: "choice", q: `“Where is the library?” the visitor asked.`, options: ["The visitor asked where is the library.", "The visitor asked where the library was.", "The visitor asked where was the library?"], correct: 1, explain: `Reported questions use statement word order and no question mark.` },
      { type: "choice", q: `In indirect speech, “yesterday” usually becomes ___.`, options: ["the next day", "that day", "the day before", "today"], correct: 2, explain: `Time words change to match the time of reporting.` }
    ]
  }
];
