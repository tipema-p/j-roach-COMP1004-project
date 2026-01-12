import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Dashboard");
    }

    async getHtml(){
        return `
        <h1 style="
            margin-bottom: 50px;
        ">Work in progress</h1>

        <p style="
            margin-bottom: 50px;
        ">text paragraph</p>

        <p>
            <a href="/posts" data-link>View Recent Posts</a>.
        </p>

        <div class="container text-center">
            <div class="row align-items-start">
                <div class="col">
                One of four columns
                </div>
                <div class="col">
                One of four columns
                </div>
                <div class="col">
                One of four columns
                </div>
                <div class="col">
                One of four columns
                </div>
            </div>
        </div>
        `;
    }
}