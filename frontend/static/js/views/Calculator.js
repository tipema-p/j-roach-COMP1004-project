import AbstractView from "./AbstractView.js";
import BudgetTracker from "./BudgetTracker.js";

//new BudgetTracker("#track");



export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Calculator");
    }

    async getHtml(){
        return `
        
        <h1>Calculator</h1>
        
        <p style="
            margin-bottom: 50px;
        ">This is the page where the calculator will be made</p>

       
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

     
}