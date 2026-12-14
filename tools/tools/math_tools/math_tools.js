/*
    - 
*/

const formulas = [
    {
        name: "Voltage",
        lhs: "V",
        rhs: "I × R",
        variables: { I: null, R: null},
        calculate: ({ I, R}) => I * R,
    },
    {
        name: "Slope-Intercept",
        lhs: "y",
        rhs: "mx + b",
        variables: { m: null, x: null, b: null},
        calculate: ({ m, x, b }) => m * x + b,
    }
]

formulas.forEach(f => {
    const opt = document.createElement("option");
    opt.value = f.name;
    opt.innerText = f.name;
    formulaSelect.appendChild(opt);
});

// createInputs({ x: null, y: null });
