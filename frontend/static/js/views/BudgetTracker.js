export default class BudgetTracker {
    constructor(querySelectorString) {
        this.root = document.querySelector(querySelectorString);
        this.root.innerHTML = BudgetTracker.html();

        this.root.querySelector(".new-entry").addEventListener("click", () =>{
            this.onNewEntryBtnClick();
        });

        //load initial data from local storage
        this.load()
    }

    static html() {
        return `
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
                <button type="button" class="new-entry">New Entry</button>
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

    load(){

    }

    updateSummary(){

    }

    save(){

    }

    addEntry(entry = {}){

    }

    getEntryRows(){

    }

    onNewEntryBtnClick(){
        
    }

    onDeleteEnrtyBtsClick(e){

    }
}