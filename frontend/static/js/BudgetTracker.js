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