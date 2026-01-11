import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor() {
        super();
        this.setTitle("Posts");
    }

    async getHtml(){
        return `
        

        <p style="
            margin-bottom: 50px;
        ">Welcome to the posts page</p>

       


        `;
    }
}