export default class BudgetTracker {
    constructor(querySelectorString) {
        this.root = document.querySelector(querySelectorString);
        this.root.innerHTML = BudgetTracker.html();

        this.root.querySelector(".new-entry").addEventListener("click", () =>{
            this.onNewEntryBtnClick();
        });
        this.root.querySelector(".save-data").addEventListener("click", () =>{
            this.onSaveBtnClick();
        });

        //load initial data from local storage
        this.load()
    }

    static html() {
        return `
        <h3><u>Budget Tracker</u></h3>

        <p>Use the table below to track your financial data, and see if you have recently been making a profit or losing money</p>

        <p>Press the New Entry button to add a new row to the table, and press the X to the right of the table to delete it</p>

        <table class ="budget-tracker">
        <thead>
            <tr>  <!--Table Headers -->
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
                <th></th>
            </tr>
        </thead>
        <tbody class="entries">
        </tbody>
        <tbody>
            <tr>
            <td colspan="5" class="controls">
                <button type="button" class="new-entry">+ New Entry</button>
            </td>   <!--Will allow the user to add more data when the button is pressed -->
            </tr>
        </tbody>
        <tfoot>
            <tr>
            <td colspan="5" class="summary">
                <strong>Total:</strong>
                <span class="total">£0.00</span>
            </td>  <!--Displays the total ammount of money being spent -->
            </tr>
        </tfoot>
        </table>
        <button type="button" class="save-data"><i class="fa fa-floppy-disk"></i>Save</button>
    `;
    }

        static entryHtml() {
        return `
            <tr>
                <td>
                    <input class="input input-date" type="date">
                </td>
                <td>
                    <input class="input input-description" type="text" placeholder="Add a Description (e.g. wages, bills, etc.)">
                </td>
                <td>
                    <select class="input input-type">
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </td>
                <td>
                    <input type="number" class="input input-amount">
                </td>
                <td>
                    <button type="button" class="delete-entry">&#10005;</button>
                </td>
            </tr>
        `;
    }

    load(){ //function to load data from local host when the webpage starts, '||' means 'or'
        const entries = JSON.parse(localStorage.getItem("budget-tracker-entries") || "[]" );

        //console.log(entries)
        //check if local storage is finding the array

        for (const entry of entries){
            this.addEntry(entry);     
        }

        this.updateSummary();
    }

    updateSummary(){  //'.reduce' - takes the array, and reduces it down to a single value
        const total = this.getEntryRows().reduce((total, row) => {
            const amount = row.querySelector(".input-amount").value;
            const isExpense = row.querySelector(".input-type").value === "expense"; 
            const modifier = isExpense ? -1 : 1; //if the row is an expense, value = -1, if not, then value = 1
            //decides if the row will add to the total or subtract from it
            return total + (amount * modifier); //makes added value either a positive or negative number
        }, 0);
        //starting total = 0

        const totalFormatted = new Intl.NumberFormat("en-GB", {
        style: 'currency',
        currency: 'GBP' //formats the total to be represented in British Pounds (£) format
        }).format(total);

        this.root.querySelector(".total").textContent = totalFormatted; //updates the text to be the calculated total
    }

    save(){ //.map allows the code to take each entry rows and convert it to something else (e.g., a format that can be used for JSON files)
        const data = this.getEntryRows().map(row => {
            return{
                date: row.querySelector(".input-date").value,
                description: row.querySelector(".input-description").value,
                type: row.querySelector(".input-type").value,
                amount: parseFloat(row.querySelector(".input-amount").value),  //parseFloat will convert the number to a float number so that the decimals are supported
            };
        });

        console.log(data);
        // can be used to check if the data is being saved and mapped correctly
        
        localStorage.setItem("budget-tracker-entries", JSON.stringify(data));
        this.updateSummary();
        
    }

    addEntry(entry = {}){   //adds the entry to the local storage
        this.root.querySelector(".entries").insertAdjacentHTML("beforeend", BudgetTracker.entryHtml());

        const row = this.root.querySelector(".entries tr:last-of-type"); 
        //injects the data into the html by picking the last added row (or newest data to be added)

        row.querySelector(".input-date").value = entry.date || new Date().toISOString().replace(/T.*/, "");
        //if no date is chosen, then the date value defaults to the current date from when adding the new row
        row.querySelector(".input-description").value = entry.description || "";  //defaults to an empty string
        row.querySelector(".input-type").value = entry.type || "income"; //defaults the dropdown to "income" 
        row.querySelector(".input-amount").value = entry.amount || 0; //defaults the value of the new entry to 0

        row.querySelector(".delete-entry").addEventListener("click", e => {
                this.onDeleteEnrtyBtsClick(e);
        });

        row.querySelectorAll(".input").forEach(input => {
            input.addEventListener("change", () => this.save());
            //whenever input fields value's changes, the save method is called so the changes are commited to local storage
        });
    }

    getEntryRows(){
        return Array.from(this.root.querySelectorAll(".entries tr"));
    }

    onNewEntryBtnClick(){
        this.addEntry(); //saves the new inputted data into local storage by calling an above function
        
    }

    onDeleteEnrtyBtsClick(e){
        e.target.closest("tr").remove();  //finds the "parent row", essentially being the same row that the delete button is associated with
        this.save(); //saves the changes to local storage
    }
    
    onSaveBtnClick(){
        this.save();
    }

    


}



