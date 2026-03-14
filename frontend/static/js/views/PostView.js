import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Viewing Posts");
    }

    async getHtml(){
        console.log(this.params.id);
        return `
        

        <p style="
            margin-bottom: 50px;
        ">Welcome to the other post page</p>

       <p style="
            margin-bottom: 50px;
        ">proves client-side url parameters are working</p>

        <hr>
        
        `;
    }
}