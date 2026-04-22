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
        ">Use this page if you just want to use the calculator and have much less text above you and more psace to add more rows</p>

       
      <div id="track">

        </div>

        `;
    }

     
}