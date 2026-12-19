import Decimal from "./decimal.mjs";

export const formulas = [
    {
        name: "Voltage",
        lhs: "V",
        rhs: "I × R",
        variablesArray: [ "I", "R" ],
        calculateFunc: ({ I, R}) => I.times(R),
        description: "The difference in electrical potential between two points.",
        symbols: [
            {
                symbol: "V",
                name: "Voltage",
                description: "The difference in electrical potential between two points. Measured in volts (V), the standard unit of electric potential."
            },
            {
                symbol: "I",
                name: "Current",
                description: "The rate at which electric charge flows past a point in a closed circuit. Measured in amps (A).",
            },
            {
                symbol: "R",
                name: "Resistance",
                description: "How strongly a material or circuit opposes the flow of electric current. Measured in ohms (Ω).",
            },
        ],
    },
    {
        name: "Slope-Intercept",
        lhs: "y",
        rhs: "mx + b",
        variablesArray: [ "m", "x", "b" ],
        calculateFunc: ({ m, x, b }) => m.times(x).plus(b),
        description: "The equation for a straight line.",
        symbols: [
            {
                symbol: "y",
                name: "y-coordinate",
                description: "Position of a point on the y-axis."
            },
            {
                symbol: "x",
                name: "x-coordinate",
                description: "Position of a point on the x-axis."
            },
            {
                symbol: "m",
                name: "Slope",
                description: "How steep the line is—change in y divided by change in x ('rise over run'). Positive slopes go up from left to right; negative slopes go down."
            },
            {
                symbol: "b",
                name: "y-intercept",
                description: "Represents where the line crosses the y-axis - this happens at the point (0, b)."
            }
        ]
    },
]