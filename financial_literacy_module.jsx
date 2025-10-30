// App.tsx
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Confetti from "react-confetti";

interface Budget {
  income: number;
  fun: number;
  saving: number;
  charity: number;
}

interface ShortAnswers {
  [key: number | string]: string;
}

const App: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [budget, setBudget] = useState<Budget>({ income: 100, fun: 0, saving: 0, charity: 0 });
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: boolean }>({});
  const [shortAnswers, setShortAnswers] = useState<ShortAnswers>({});
  const [projectSubmitted, setProjectSubmitted] = useState<boolean>(false);
  const [showBadge, setShowBadge] = useState<boolean>(false);

  // Handle quiz answer selection
  const handleAnswer = (question: number, correct: boolean) => {
    if (quizAnswers[question] === undefined) {
      setQuizAnswers({ ...quizAnswers, [question]: correct });
      if (correct) setScore(score + 1);
    }
  };

  // Handle budget slider changes
  const handleBudgetChange = (field: keyof Budget, value: number) => {
    const totalOther = Object.keys(budget)
      .filter((f) => f !== "income" && f !== field)
      .reduce((acc, f) => acc + budget[f as keyof Budget], 0);
    if (value + totalOther <= budget.income) {
      setBudget({ ...budget, [field]: value });
    }
  };

  const nextStep = () => setStep(step + 1);
  const submitProject = () => setProjectSubmitted(true);
  const finishModule = () => {
    setStep(9);
    setShowBadge(true);
  };
  const restartModule = () => {
    setStep(1);
    setScore(0);
    setQuizAnswers({});
    setShortAnswers({});
    setBudget({ income: 100, fun: 0, saving: 0, charity: 0 });
    setProjectSubmitted(false);
    setShowBadge(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center text-green-600">💸 Smart Money Adventures: Financial Literacy</h1>
      <Progress value={(step / 9) * 100} />

      {/* Step 1: Personal Saving */}
      {step === 1 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-semibold">1. Understanding Personal Saving 💰</h2>
            <p>Saving means putting money aside instead of spending it all immediately. It prepares you for future needs like buying a gift, helping family, or saving for college.</p>
            <p>Even small amounts saved regularly can grow into something meaningful. A good rule is to save at least 10% of any money you receive.</p>
            <p>Use a piggy bank, a savings account, or a digital app to track your goals. A clear goal, like saving for a new bike, keeps you motivated.</p>
            <p>Learning to save early builds discipline and smart money habits. Tracking your savings teaches responsibility and value of money.</p>
            <p>Setting challenges like “save $5 per week” can make saving fun and engaging.</p>
            <p><strong>Fun Fact:</strong> Ancient Mesopotamian temples were the first banks where people stored silver!</p>
            <Button onClick={nextStep}>Take Quiz</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Quiz - Personal Saving */}
      {step === 2 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-xl font-semibold">Quiz: Personal Saving</h2>
            <p>1. Why is saving money important?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(1, true)}>To prepare for future needs</Button>
              <Button onClick={() => handleAnswer(1, false)}>To spend faster</Button>
            </div>
            <p>2. Which is a good way to save money?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(2, true)}>Use a savings account or piggy bank</Button>
              <Button onClick={() => handleAnswer(2, false)}>Spend all your allowance immediately</Button>
            </div>
            <p>3. What is one important rule for successful saving?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(3, true)}>Save regularly and consistently</Button>
              <Button onClick={() => handleAnswer(3, false)}>Only save when you feel like it</Button>
            </div>
            <p>4. Short answer: Write one way you could start saving money now.</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[1] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 1: e.target.value })}
            />
            <p>5. Short answer: Name a goal you could save for.</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[2] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 2: e.target.value })}
            />
            <Button onClick={nextStep}>Next Section</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Budgeting Basics */}
      {step === 3 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-semibold">2. Budgeting Basics 📊</h2>
            <p>A budget is a simple plan that shows how you’ll use your money. It lists income (money you earn) and expenses (money you spend).</p>
            <p>The goal is to ensure expenses don’t exceed income, and ideally, that you have money left to save.</p>
            <p>Budgets help you make smart choices and track your spending. Some use spreadsheets or apps, others prefer writing it down.</p>
            <p>Regularly reviewing your budget helps spot habits to adjust and improve saving. It also reduces stress by preparing for unexpected costs.</p>
            <p>Try discussing your budget with family or friends for new insights. Experimenting early helps understand real-world money decisions.</p>
            <p><strong>Fun Fact:</strong> “Budget” comes from the Latin word “bulga” meaning leather bag, used to store coins!</p>
            <Button onClick={nextStep}>Try a Budgeting Example</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Interactive Budget */}
      {step === 4 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-xl font-semibold">Interactive: Create Your Own Budget 📝</h2>
            <p>Your weekly allowance is $100. Choose amounts for Fun, Saving, and Charity:</p>
            <div className="space-y-2">
              {["fun", "saving", "charity"].map((field) => (
                <div key={field}>
                  <label>
                    {field === "fun" ? "🎮 Fun Spending" : field === "saving" ? "💰 Savings" : "❤️ Charity"} ($0–$100):
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={budget[field as keyof Budget]}
                    onChange={(e) => handleBudgetChange(field as keyof Budget, parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              ))}
              <p>Total Allocated: ${budget.fun + budget.saving + budget.charity}</p>
              <p>Remaining: ${budget.income - (budget.fun + budget.saving + budget.charity)}</p>
              <p>Example: $50 Fun, $30 Saving, $20 Charity balances enjoyment, future goals, and kindness.</p>
            </div>
            <Button onClick={nextStep}>Next: Budget Quiz</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Quiz - Budgeting */}
      {step === 5 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-xl font-semibold">Quiz: Budgeting Basics</h2>
            <p>1. What should you do if expenses exceed income?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(4, true)}>Spend less or earn more</Button>
              <Button onClick={() => handleAnswer(4, false)}>Ignore it</Button>
            </div>
            <p>2. Which is a good budgeting habit?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(5, true)}>Track income and expenses</Button>
              <Button onClick={() => handleAnswer(5, false)}>Spend randomly</Button>
            </div>
            <p>3. Why review a budget regularly?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(6, true)}>Adjust for changes and save better</Button>
              <Button onClick={() => handleAnswer(6, false)}>It’s unnecessary</Button>
            </div>
            <p>4. Short answer: Name one expense in a budget.</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[3] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 3: e.target.value })}
            />
            <p>5. Short answer: Describe a way to save money.</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[4] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 4: e.target.value })}
            />
            <Button onClick={nextStep}>Next Section</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 6: Interest */}
      {step === 6 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-semibold">3. How Interest Works 🏦</h2>
            <p>Interest is extra money earned when saving or a fee when borrowing. It’s a reward for saving or cost for borrowing.</p>
            <p>Example: Save $100 at 5% interest → $105 after 1 year. Compound interest grows even more over time!</p>
            <p>Compound interest is like a snowball rolling downhill, gaining more money. Saving early gives time for growth.</p>
            <p>Understanding interest helps make smart loan and savings decisions. Even small savings grow over time.</p>
            <p>Comparing bank rates lets you maximize savings. Understanding interest builds confidence managing money.</p>
            <p><strong>Fun Fact:</strong> Einstein called compound interest “the eighth wonder of the world.”</p>
            <Button onClick={nextStep}>Take Quiz</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 7: Quiz - Interest */}
      {step === 7 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-xl font-semibold">Quiz: Interest</h2>
            <p>1. What is interest?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(7, true)}>Extra money earned or paid</Button>
              <Button onClick={() => handleAnswer(7, false)}>Money that disappears</Button>
            </div>
            <p>2. If you save $200 at 5%, how much after 1 year?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(8, true)}>$210</Button>
              <Button onClick={() => handleAnswer(8, false)}>$195</Button>
            </div>
            <p>3. Why is compound interest powerful?</p>
            <div className="space-x-2">
              <Button onClick={() => handleAnswer(9, true)}>It grows money over time</Button>
              <Button onClick={() => handleAnswer(9, false)}>It decreases savings</Button>
            </div>
            <p>4. Short answer: Give one example of earning interest.</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[5] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 5: e.target.value })}
            />
            <p>5. Short answer: Why is starting to save early helpful?</p>
            <input
              type="text"
              placeholder="Type your answer here..."
              className="border p-2 w-full"
              value={shortAnswers[6] || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, 6: e.target.value })}
            />
            <Button onClick={nextStep}>Next: Project</Button>
          </CardContent>
        </Card>
      )}

      {/* Step 8: Student Project */}
      {step === 8 && (
        <Card>
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-semibold">🎓 Project: Create Your Own Budget Plan</h2>
            <p>Using what you’ve learned, create a simple personal budget plan. Include:</p>
            <ul className="list-disc pl-6">
              <li>Weekly or monthly income</li>
              <li>Planned expenses (fun, saving, charity, etc.)</li>
              <li>Planned savings</li>
              <li>Optional: How interest could grow your savings</li>
            </ul>
            <textarea
              placeholder="Write or paste your project here..."
              className="border p-2 w-full h-40"
              value={shortAnswers.project || ""}
              onChange={(e) => setShortAnswers({ ...shortAnswers, project: e.target.value })}
            />
            <div className="space-x-2">
              <Button onClick={submitProject} disabled={projectSubmitted}>
                {projectSubmitted ? "Project Submitted ✅" : "Submit Project"}
              </Button>
              <Button onClick={finishModule}>Finish Module</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 9: Completion Badge */}
      {step === 9 && (
        <Card>
          <CardContent className="text-center space-y-4">
            {showBadge && typeof window !== "undefined" && <Confetti width={window.innerWidth} height={window.innerHeight} />}
            <h2 className="text-2xl font-semibold">🎉 Congratulations!</h2>
            <p>You’ve completed the Smart Money Adventures module!</p>
            <p>Total Quiz Score: {score} / 9</p>
            <p>{projectSubmitted ? "✅ Project submitted!" : "❌ Project not submitted."}</p>
            <p>🏅 You earned the <strong>Budget Pro</strong> badge!</p>
            <p>Keep practicing smart money habits — save, budget, and watch your money grow!</p>
            <Button onClick={restartModule}>Restart Module</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default App;
