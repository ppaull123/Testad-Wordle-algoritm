/**
 * dessa tester verifierar Wordle-algoritmens feedback genom att täcka:
 * 1. exakt match (alla bokstäver correct)
 * 2. inga matchande bokstäver (alla incorrect)
 * 3. blandad feedback (correct, misplaced och incorrect i samma gissning)
 * 4. hantering av dubbla bokstäver så att en bokstav i det utvalda ordet
 *    inte används fler gånger än den förekommer
 */

import { checkGuess } from "./wordleFeedback.js";

test("returns all correct for exact match", () => {
    const result = checkGuess("APPLE", "APPLE");

    expect(result.length).toBe(5);

    expect(result[0].result).toBe("correct");
    expect(result[1].result).toBe("correct");
    expect(result[2].result).toBe("correct");
    expect(result[3].result).toBe("correct");
    expect(result[4].result).toBe("correct");
});

test("returns all incorrect when no letter match", () => {
    const result = checkGuess("FIELD", "MAYOR");

    expect(result.length).toBe(5);

    expect(result[0].result).toBe("incorrect");
    expect(result[1].result).toBe("incorrect");
    expect(result[2].result).toBe("incorrect");
    expect(result[3].result).toBe("incorrect");
    expect(result[4].result).toBe("incorrect");
});

test("returns mixed results for partial match", () => {
    const result = checkGuess("FOCUS", "BOUND");

    expect(result.length).toBe(5);

    expect(result[0].result).toBe("incorrect");
    expect(result[1].result).toBe("correct");
    expect(result[2].result).toBe("incorrect");
    expect(result[3].result).toBe("misplaced");
    expect(result[4].result).toBe("incorrect");
});

test("returns correct handling of duplicate letters", () => {
    const result = checkGuess("APPLE", "ALLEY");

    expect(result.length).toBe(5);

    expect(result[0].result).toBe("correct");
    expect(result[1].result).toBe("incorrect");
    expect(result[2].result).toBe("incorrect");
    expect(result[3].result).toBe("misplaced");
    expect(result[4].result).toBe("misplaced");
});