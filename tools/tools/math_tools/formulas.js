import Decimal from "./decimal.mjs";

export const formulas = [
    {
        name: "Voltage",
        lhs: "V",
        rhs: "I × R",
        variablesArray: [ "I", "R" ],
        calculateFunc: ({ I, R}) => I.times(R),
    },
    {
        name: "Slope-Intercept",
        lhs: "y",
        rhs: "mx + b",
        variablesArray: [ "m", "x", "b" ],
        calculateFunc: ({ m, x, b }) => m.times(x).plus(b),
    },
]