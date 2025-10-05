class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear(); // Setel ulang kalkulator saat pertama kali dibuat
    }

    // Fungsi untuk membersihkan semua (AC)
    clear() {
        this.currentOperand = "0";
        this.previousOperand = "";
        this.operation = undefined;
    }

    // Fungsi untuk menghapus satu digit (C)
    delete() {
        if (this.currentOperand === "0") return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === "") {
            this.currentOperand = "0";
        }
    }

    // Fungsi untuk menambahkan angka atau titik ke layar
    appendNumber(number) {
        // Mencegah ada lebih dari satu titik
        if (number === "." && this.currentOperand.includes(".")) return;
        // Ganti '0' di awal jika angka lain ditekan
        if (this.currentOperand === "0" && number !== ".") {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand =
                this.currentOperand.toString() + number.toString();
        }
    }

    // Fungsi saat operator dipilih
    chooseOperation(operation) {
        if (this.currentOperand === "" && this.previousOperand === "") return;
        // Jika sudah ada operasi sebelumnya, hitung dulu
        if (this.previousOperand !== "") {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = "";
    }

    // Fungsi untuk melakukan perhitungan
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case "+":
                computation = prev + current;
                break;
            case "−": // Perhatikan ini bukan tanda minus biasa '-'
                computation = prev - current;
                break;
            case "×":
                computation = prev * current;
                break;
            case "÷":
                if (current === 0) {
                    // Mencegah pembagian dengan nol
                    alert("Tidak bisa membagi dengan 0!");
                    return;
                }
                computation = prev / current;
                break;
            case "%":
                computation = (prev / 100) * current; // Logika umum untuk persen
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = "";
    }

    // Fungsi untuk memformat angka (misal: 1,000)
    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split(".")[0]);
        const decimalDigits = stringNumber.split(".")[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = "";
        } else {
            integerDisplay = integerDigits.toLocaleString("en", {
                maximumFractionDigits: 0,
            });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    // Fungsi untuk memperbarui tampilan di layar
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(
            this.currentOperand
        );
        if (this.operation != null) {
            // Baris inilah yang kita perbaiki untuk menambahkan spasi
            this.previousOperandTextElement.innerText = `${this.getDisplayNumber(
                this.previousOperand
            )} ${this.operation} `;
        } else {
            this.previousOperandTextElement.innerText = "";
        }
    }
}

// --- Menghubungkan Elemen HTML ke JavaScript ---

// Seleksi semua tombol dan layar
const numberButtons = document.querySelectorAll(
    ".btn:not(.btn-clear):not(.btn-delete):not(.btn-operator):not(.btn-equal)"
);
const operatorButtons = document.querySelectorAll(".btn-operator");
const equalsButton = document.querySelector(".btn-equal");
const deleteButton = document.querySelector(".btn-delete");
const allClearButton = document.querySelector(".btn-clear");
const previousOperandTextElement = document.querySelector(".prev-operation");
const currentOperandTextElement = document.querySelector(".after-operation");

// Membuat objek kalkulator baru dari class
const calculator = new Calculator(
    previousOperandTextElement,
    currentOperandTextElement
);

// Menambahkan event listener untuk setiap tombol angka
numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        calculator.appendNumber(button.innerText);
        calculator.updateDisplay();
    });
});

// Menambahkan event listener untuk setiap tombol operator
operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        calculator.chooseOperation(button.innerText);
        calculator.updateDisplay();
    });
});

// Event listener untuk tombol sama dengan (=)
equalsButton.addEventListener("click", (button) => {
    calculator.compute();
    calculator.updateDisplay();
});

// Event listener untuk tombol All Clear (AC)
allClearButton.addEventListener("click", (button) => {
    calculator.clear();
    calculator.updateDisplay();
});

// Event listener untuk tombol Delete (C)
deleteButton.addEventListener("click", (button) => {
    calculator.delete();
    calculator.updateDisplay();
});

// Inisialisasi tampilan awal
calculator.updateDisplay();
