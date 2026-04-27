import AbstractView from "./AbstractView.js";

export default class extends AbstractView{
    constructor(params) {
        super(params);
        this.setTitle("Examples & Stories");
    }

    async getHtml(){
        return `
        

        <h1 style="
            margin-bottom: 50px;
        "><u>Examples and Stories of Student Budgeting</u></h1>

        

        <div class="accordion" id="accordionExample" style="
                margin-left: 150px;
                margin-right: 150px;
            ">
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                    Reports from the 2025 National Student Money Survey
                </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    For the past 13 years, there has been a National Student Money Survey that is released by an organisation called <strong>Save the Student</strong> (STS), 
                    which is an organisation dedicated to providing infomation about University life, Student Finance and the cost of univeristy, as well as providing additional information,
                    such as the best student bank accounts and how to budget at university. Their most recent survey from 2025 provided a much needed insight on how current Univeristy Students
                    feel towards their budgeting, especially as this is the first academic year in almost a decade to increase the cost of tuition fees. some of the key findings from this survey are:
                    
                    <ul>
                        <li>Surveyed students spend an average of £1,142 per month</li>
                        <li>On average, the Maintenance Loan falls short of covering living costs by £502 per month.</li>
                        <li>Over 61% of students skip meals at least some of the time to save money.</li>
                        <li>Of those surveyed, 10% used a food bank in the 2024/25 academic year.</li>
                        <li>The average parental contribution has dropped to £146 per month, by comparision, last year the average was £171</li>
                        <li>41% have considered dropping out of university due to money-related issues.</li>
                    </ul>
                    <br>

                    <br>Reference: https://www.savethestudent.org/money/surveys/student-money-survey-2025-results.html
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    Accordion Item #2
                </button>
                </h2>
                <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <strong>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    Accordion Item #3
                </button>
                </h2>
                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                </div>
                </div>
            </div>
            </div>

        <p> </p>

        <p>
            <a href="/posts/2" data-link>View our Tips on how to improve your Budgeting</a>.
        </p>

        <hr>
        `;
    }
}