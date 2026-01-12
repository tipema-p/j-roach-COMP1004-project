import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Posts");
    }

    async getHtml(){
        return `
        

        <p style="
            margin-bottom: 50px;
        ">Welcome to the posts page</p>

       <p>
            <a href="/posts/2" data-link>View the other posts page</a>.
        </p>


        `;
    }
}