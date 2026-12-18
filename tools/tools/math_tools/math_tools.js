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

        // create header explaining formula
        const details = document.createElement("details");
        details.innerHTML = `
            <summary>
                <b>${formula.name}:</b> ${formula.lhs} = ${formula.rhs}
            </summary>
            <b>Description:</b> Test Description
        `;
        this.mathDiv.appendChild(details);
        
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
        text.innerText = "" + formula.lhs + " = ";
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
        Object.entries(this.view.inputs).forEach(([k, v]) => {
            v.addEventListener("input", () => {
                v.value = sanitizeDecimalInput(v.value);
                if (v.value == null || v.value === "" || v.value == "-" || v.value == ".") 
                    return;
                this.model.variables[k] = (v.value) ? Decimal(v.value) : "";
                this.update();
            });
        })

        this.update();
    }

    update() {
        // Try calculation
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
        .replace(/[^0-9.-]/g, '')   // 1. Allow digits, dots, and minus signs
        .replace(/(?!^)-/g, '')     // 2. Remove any minus sign not at the start
        .replace(/(\..*)\./g, '$1'); // 3. Keep only the first decimal point

    return valid;
}

const formulas = [
    new Formula({
        name: "Voltage",
        lhs: "V",
        rhs: "I × R",
        variablesArray: [ "I", "R" ],
        calculateFunc: ({ I, R}) => I.times(R),
    }),
    new Formula({
        name: "Slope-Intercept",
        lhs: "y",
        rhs: "mx + b",
        variablesArray: [ "m", "x", "b" ],
        calculateFunc: ({ m, x, b }) => m.times(x).plus(b),
    }),
]

const controller = new CalculatorController(formulas);