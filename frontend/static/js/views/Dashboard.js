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
            margin-bottom: 15px;
        ">The goal of this website is to help students, or anyone, who wishes to improve on their spending, by reducing their current weekly spending and improving their overall money managment.</p>

        <p style="
            margin-bottom: 5px;
        ">This can be helped through the user of our <u>Budget Tracker</u>, to help students realise how much they are truly spending from being able to list their previous income and expenses </p>

        <p style="
            margin-bottom: 25px;
        ">Users can download the data they save to the tracker into a csv file, and they can also upload their own csv files in order to compare data in a seperate table</p>


        <p style="
            margin-bottom: 25px;
        ">Within this webpage, there will also be many information from articles on how to reduce your overall spending, and some useful tips regarding how to spend your money.</p>


        <p style="
            margin-bottom: 30px;
        ">The <u>Budget Tracker</u> will always be accessible on every page towards the bottom, but you can change the top half of the webpage by either clicking the blue links below or by choosing a page through the Nav Bar on the top left</p>

       

        <div class="container text-center">
            <div class="row align-items-start">
                <div class="col">
                 <p>
                    Would you rather have a page thats more dedicated to the calculator?
                 </p>
                
                <p>
                    <a href="/calculator" data-link>Click here</a>.
                 </p>
                </div>
                <div class="col">
                 <p>
                    See all of the recent articles added to our website about Student Budgeting!
                 </p>
                
                <p>
                    <a href="/posts" data-link>View our Recent Posts</a>.
                 </p>
                </div>
                <div class="col">
                 <p>
                    Want to know how to start Budgeting? Click the link below
                 </p>
                
                <p>
                    <a href="/posts/2" data-link>Start Budgeting now</a>.
                 </p>
                </div>
                
            </div>
        </div>


        <hr>
        `;
    }
}