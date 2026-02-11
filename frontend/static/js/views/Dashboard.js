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
        "><u>How to reduce your spending as a Student</u></h1>

        <p class="lead" style="
            margin-bottom: 25px;
        ">The goal of this website is to help students, or anyone, who wishes to improve on their spending, by reducing their current weekly spending and improving their overall money managment.</p>

        <p style="
            margin-bottom: 25px;
        ">Within this webpage, there will be many information from articles on how to reduce your overall spending, and some useful tips regarding how to spend your money.</p>


        <p style="
            margin-bottom: 50px;
        ">There is also a Money Spending Tracker within this webpage, which you are free to use to calculate how much you have spent this week, as well as how much you may be spending on subscriptions. </p>

       

        <div class="container text-center">
            <div class="row align-items-start">
                <div class="col">
                One of four columns
                </div>
                <div class="col">
                 <p>
                    See all of the recent articles added to our website!
                 </p>
                
                <p>
                    <a href="/posts" data-link>View Recent Posts</a>.
                 </p>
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