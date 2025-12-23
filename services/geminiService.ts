
import { GoogleGenAI, Type } from "@google/genai";
import { BattleCategory, QuizQuestion } from '../types';

// This is a mock implementation because we cannot use process.env.API_KEY here.
// In a real application, you would initialize and use the GoogleGenAI client.
/*
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
*/

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            description: "A list of 5 multiple-choice questions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    questionText: {
                        type: Type.STRING,
                        description: "The text of the question."
                    },
                    options: {
                        type: Type.ARRAY,
                        description: "An array of 4 possible answers.",
                        items: { type: Type.STRING }
                    },
                    correctAnswerIndex: {
                        type: Type.INTEGER,
                        description: "The 0-based index of the correct answer in the options array."
                    },
                    explanation: {
                        type: Type.STRING,
                        description: "A brief explanation for why the correct answer is right."
                    }
                },
                required: ["questionText", "options", "correctAnswerIndex", "explanation"]
            }
        }
    },
    required: ["questions"]
};

// Mocked questions for a smooth experience without a live API key.
const mockedQuestions: { [key in BattleCategory]: QuizQuestion[] } = {
    "Logical Reasoning": [
        { questionText: "If all Zips are Zaps and some Zaps are Zops, what can be concluded?", options: ["All Zips are Zops", "Some Zips are Zops", "No Zips are Zops", "Cannot be determined"], correctAnswerIndex: 3, explanation: "The premises don't establish a definite relationship between Zips and Zops." },
        { questionText: "Which number logically follows this series? 4, 6, 9, 13, __", options: ["16", "17", "18", "19"], correctAnswerIndex: 2, explanation: "The difference between numbers increases by 1 each time (2, 3, 4, so the next is 5). 13 + 5 = 18." },
        { questionText: "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?", options: ["Grandmother", "Grandfather", "Daughter", "Granddaughter"], correctAnswerIndex: 3, explanation: "A is the daughter of C, and D is the father of C, making A the granddaughter of D." },
        { questionText: "Statement: All artists are whimsical. Some whimsical people are rich. Conclusion: All artists are rich.", options: ["True", "False", "Uncertain"], correctAnswerIndex: 1, explanation: "Just because some whimsical people are rich doesn't mean all artists, who are whimsical, are also rich." },
        { questionText: "Look at this series: 7, 10, 8, 11, 9, 12, ... What number should come next?", options: ["7", "10", "12", "13"], correctAnswerIndex: 1, explanation: "This is an alternating series of addition and subtraction. 7+3=10, 10-2=8, 8+3=11, 11-2=9, 9+3=12, 12-2=10." }
    ],
    "Quantitative Aptitude": [
        { questionText: "A car travels at 60 km/h and covers a distance in 4 hours. How much time will it take to cover the same distance at 80 km/h?", options: ["2 hours", "3 hours", "5 hours", "6 hours"], correctAnswerIndex: 1, explanation: "Distance = 60 * 4 = 240 km. Time = Distance / Speed = 240 / 80 = 3 hours." },
        { questionText: "The price of a shirt is increased by 25% and then decreased by 20%. What is the final change in price?", options: ["5% increase", "0% change", "5% decrease", "2% increase"], correctAnswerIndex: 1, explanation: "Let price be 100. After 25% increase, it's 125. 20% decrease of 125 is 25. 125 - 25 = 100. No net change." },
        { questionText: "If 15 men can do a work in 10 days, how many days will 25 men take to do the same work?", options: ["4 days", "5 days", "6 days", "8 days"], correctAnswerIndex: 2, explanation: "Total work = 15 * 10 = 150 man-days. Days required for 25 men = 150 / 25 = 6 days." },
        { questionText: "What is the simple interest on $500 for 4 years at 5% per annum?", options: ["$50", "$80", "$100", "$120"], correctAnswerIndex: 2, explanation: "Simple Interest = P * R * T / 100 = 500 * 5 * 4 / 100 = $100." },
        { questionText: "The average of 5 numbers is 20. If one number is removed, the average becomes 23. What is the removed number?", options: ["8", "10", "12", "15"], correctAnswerIndex: 0, explanation: "Sum of 5 numbers = 5*20=100. Sum of 4 numbers = 4*23=92. Removed number = 100-92=8." }
    ],
    "Puzzles": [
        { questionText: "What has an eye, but cannot see?", options: ["A potato", "A needle", "A hurricane", "A storm"], correctAnswerIndex: 1, explanation: "A needle has an 'eye' for the thread, but it cannot see." },
        { questionText: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?", options: ["A dream", "A map", "A painting", "A photograph"], correctAnswerIndex: 1, explanation: "A map depicts all these features without containing the actual objects." },
        { questionText: "What is full of holes but still holds water?", options: ["A net", "A sieve", "A sponge", "A strainer"], correctAnswerIndex: 2, explanation: "A sponge is porous (full of holes) and absorbs water." },
        { questionText: "What is always in front of you but can’t be seen?", options: ["The past", "The air", "The future", "Your nose"], correctAnswerIndex: 2, explanation: "The future is always ahead of us, but we cannot see what it holds." },
        { questionText: "What can you catch, but not throw?", options: ["A ball", "A fish", "A frisbee", "A cold"], correctAnswerIndex: 3, explanation: "This is a play on words. You can 'catch a cold,' but you can't throw it." }
    ]
};

export const geminiService = {
    async generateQuizQuestions(category: BattleCategory): Promise<QuizQuestion[]> {
        console.log(`Generating quiz for category: ${category}`);
        
        // This is where the actual API call would go.
        /*
        const response = await ai.models.generateContent({
           model: "gemini-3-flash-preview",
           contents: `Generate 5 high-quality, multiple-choice questions for the category: "${category}". The questions should be challenging and suitable for a competitive aptitude quiz. Ensure there are exactly 4 options for each question.`,
           config: {
             responseMimeType: "application/json",
             responseSchema: quizSchema,
           },
        });
        const parsedResponse = JSON.parse(response.text.trim());
        return parsedResponse.questions;
        */

        // Return mocked data instead for this environment.
        await new Promise(res => setTimeout(res, 1500)); // Simulate API latency
        console.log("Returning mocked questions.");
        return mockedQuestions[category];
    }
};
