import AbstractView from "./AbstractView.js";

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

       


        `;
    }
}