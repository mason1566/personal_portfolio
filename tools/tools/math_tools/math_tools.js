import Decimal from "./decimal.mjs";

class Formula {
    constructor({ name, lhs, rhs, variablesArray, calculateFunc }) {
        this.name = name;
        this.lhs = lhs;
        this.rhs = rhs;
        this.variables = variablesArray;
        this.calculate = calculateFunc;
    }
}

class CalculatorModel {
    formulas = null;
    currentFormula = null;
    variables = null;

    constructor(formulas) {
        if (!formulas)
            throw new Error("Invalid formulas array.");
        this.formulas = formulas;
    }

    setFormula(formula) {
        if (formula) 
            this.currentFormula = formula;
        
        this.variables = {};
        formula.variables.forEach(v => this.variables[v] = null);
    }

    setVariable(variable, value) {
        if (!(variable in variables)) 
            throw new Error("Invalid variable name.");
        variables[variable] = value;
    }

    areVariablesSet() {
        for (const v in this.variables) {
            if (this.variables[v] == null || this.variables[v] === "")
                return false;
        }
        return true;
    }

    calculate() {
        if (!this.currentFormula)
            throw new Error("No formula is set.");

        // check if variables are filled
        if (!this.areVariablesSet())
            throw new Error("Variable(s) not set.");

        return this.currentFormula.calculate(this.variables);
    }
}

class CalculatorView {
    formulaSelect;
    mathDiv;
    inputs;
    result;

    constructor(formulas) {
        this.mathDiv = mathDiv;
        this.formulaSelect = formulaSelect;

        formulas.forEach((f, i) => {
            const opt = document.createElement("option");
            opt.value = i;
            opt.innerText = f.name;
            this.formulaSelect.appendChild(opt);
        });
    }

    renderFormula(formula) {
        console.log(formula);

        this.mathDiv.innerHTML = "";
        this.inputs = {};
        
        // setup variable input elements
        formula.variables.forEach(v => {
            const div = document.createElement("div");
            this.mathDiv.appendChild(div);

            const text = document.createElement("b");
            text.innerText = `${v}: `;
            div.appendChild(text);

            const input = document.createElement("input");
            input.type = "text";
            input.inputMode = "decimal";
            input.pattern = "\d+(\.\d+)?";
            input.title = "Enter a number, e.g. 42 or 3.14";
            input.required = true;
            div.appendChild(input);

            this.inputs[v] = input;
        });

        // setup result output element
        const output = document.createElement("div");
        this.mathDiv.appendChild(output);
        const text = document.createElement("b");
        text.innerText = "" + formula.lhs + ": ";
        this.mathDiv.appendChild(text);
        this.result = document.createElement("span");
        this.mathDiv.appendChild(this.result);
    }

    renderResult(result) {
        this.result.innerText = result;
    }
}

class CalculatorController {
    model;
    view;

    constructor(formulas) {
        if (!formulas)
            throw new Error("Invalid formulas array.");
        this.model = new CalculatorModel(formulas);
        this.view = new CalculatorView(formulas);

        this.view.formulaSelect.addEventListener("input", e => {
            this.setFormula(this.model.formulas[e.target.value]);
        });

        // set formula to first in array
        this.setFormula(this.model.formulas[0]);
    }

    setFormula(formula) {
        this.model.setFormula(formula);
        this.view.renderFormula(formula);

        // set up input event listeners
        Object.keys(this.view.inputs).forEach(k => {
            this.view.inputs[k].addEventListener("input", () => {
                this.view.inputs[k].value = sanitizeDecimalInput(this.view.inputs[k].value);
                this.model.variables[k] = parseFloat(this.view.inputs[k].value);
                this.update();
            });
        });

        Object.entries(this.view.inputs).forEach(([k, v]) => {
            v.addEventListener("input", () => {
                v.value = sanitizeDecimalInput(v.value);
                this.model.variables[k] = (v.value) ? parseFloat(v.value) : "";
                this.update();
            });
        })

        this.update();
    }

    update() {
        try {
            let result = this.model.calculate();
            this.view.renderResult(result);
        } catch (e) {
            this.view.renderResult(e.message)
        }
    }
}

function sanitizeDecimalInput(input) {
    const valid = input
        .replace(/[^0-9.]/g, '')
        .replace(/(\..*)\./g, '$1');
    // console.log(valid)
    return valid;
}

const formulas = [
    new Formula({
        name: "Voltage",
        lhs: "V",
        rhs: "I × R",
        variablesArray: [ "I", "R" ],
        calculateFunc: ({ I, R}) => I * R,
    }),
    new Formula({
        name: "Slope-Intercept",
        lhs: "y",
        rhs: "mx + b",
        variablesArray: [ "m", "x", "b" ],
        calculateFunc: ({ m, x, b }) => m * x + b,
    }),
]



formulaSelect.addEventListener("input", (event) => {
    // selectFormula(event.target.value)
});

const controller = new CalculatorController(formulas);











// let currentFormula = null;

/*
function selectFormula(name) {
    const formula = formulas.find((f) => f.name == name);
    if (!formula) 
        return;
    currentFormula = formula;

    // create input elements for variables
    createFormulaInputs(formula.variables);
}
*/

// const validNumber = /^-?\d*\.?\d*$/;

/*
function createFormulaInputs(variables) {
    // clear current inputs
    math.innerHTML = "";

    Object.keys(variables).forEach(v => {
        const li = document.createElement("li");

        const text = document.createElement("b");
        text.innerText = `${v}: `;
        li.appendChild(text);

        const input = document.createElement("input");
        input.type = "text";
        input.inputMode = "decimal";
        input.pattern = "\d+(\.\d+)?";
        input.title = "Enter a number, e.g. 42 or 3.14";
        input.required = true;
        input.dataset.last = "";
        
        input.addEventListener("change", () => {
            if (validNumber.test(input.value)) {
                // input.dataset.last = input.value;
                currentFormula.variables[v] = parseFloat(input.value);
            } else {
                input.value = (currentFormula.variables[v]) ? currentFormula.variables[v] : "";
            }
        });
        li.appendChild(input);

        math.appendChild(li);
    });
}
*/

/*
function tryCalculation() {
    if (!currentFormula) 
        return null;

    // check if variables are filled
    for (const v of Object.keys(currentFormula.variables)) {
        if (currentFormula.variables[v] == null) 
            return null;
    }
    
    return currentFormula.calculate(currentFormula.variables);
}
*/

// selectFormula(formulaSelect.value);