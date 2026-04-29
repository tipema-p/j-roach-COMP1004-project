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
                    <strong>Reports from the 2025 National Student Money Survey</strong>
                </button>
                </h2>
                <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                    <p>For the past 13 years, there has been a National Student Money Survey that is released by an organisation called <strong>Save the Student</strong> (STS), 
                    which is an organisation dedicated to providing infomation about University life, Student Finance and the cost of univeristy, as well as providing additional information,
                    such as the best student bank accounts and how to budget at university. Their most recent survey from 2025 provided a much needed insight on how current Univeristy Students
                    feel towards their budgeting, especially as this is the first academic year in almost a decade to increase the cost of tuition fees. Some of the key findings from this survey are:
                    
                    <ul>
                    <br>
                        <li>Surveyed students spend an average of £1,142 per month.</li>
                        <li>On average, the Maintenance Loan falls short of covering living costs by £502 per month.</li>
                        <li>Over 61% of students skip meals at least some of the time to save money.</li>
                        <li>Of those surveyed, 10% used a food bank in the 2024/25 academic year.</li>
                        <li>The average parental contribution has dropped to £146 per month, by comparision, last year the average was £171.</li>
                        <li>41% have considered dropping out of university due to money-related issues.</li>
                    </ul>
                    It was reported that 93% of Students that took the survey said that they budget, but many of those people were not given the right amount of financial education,
                    as 50% say it is not easy to get advice from their University, while 71% wish they'd also had better financial education. This survey is a prime example of how financial education
                    can go a long way, especially for University Students.
                    <br>
                    <br>Reference: https://www.savethestudent.org/money/surveys/student-money-survey-2025-results.html - Jake Butler in Student Money Surveys
                    </p>
                </div>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                    <strong>Student Voices on cost of living 2022-2023</strong>
                </button>
                </h2> 
                <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                <p>Within this article, 25 students from universities across England wherer interviewed to help gain a better understanding of the challenges from the rising cost of living.
                Some quotes from the interview really caught our attention:
                <ul>
                    <br>
                    <li>"The main thing is the bills. I've just noticed that they've skyrocketed, and they've exceeded what I've budgeted for." - <strong>Zahra, aged 22</strong></li>
                    <li>"When it was really cold, instead of putting the heating on I just [went] to the library...that I knew was hot, just to stay there." - <strong>Ryan, aged 18</strong></li>
                    <li>"The cost of living crisis makes me really scared for the future. I have these...mental spirals of worrying about what [I'm] going to do after uni." - <strong>David, aged 34</strong></li>
                </ul>
                
                <br>
                Because of the rise of the cost of living, many University students are affected with how much they can spend on their essenstials such as food and their bills, which also ends up
                affecting other aspects of their life such as their social-life and mental health. As much as the cost of living isn't their fault, it is still importantn to think about budgeting
                and saving money where you can, as prices in the UK only seem to be rising each year.
                <br>
                <br>Reference: https://www.ons.gov.uk/peoplepopulationandcommunity/educationandchildcare/articles/studentvoicesexperiencesoftherisingcostofliving/2023-09-06 - Hayley Swain
                </p>
                </div>
            </div>
            <div class="accordion-item">
                <h2 class="accordion-header">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                    <strong>What the Budget means for young people - The Education Hub, Nov 2025</strong>
                </button>
                </h2>
                <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                <div class="accordion-body">
                <p>More recently, the government have announced that if you're from a low-income family and studying certain subjects full-time at university, from 2028/2029, you will be able to
                get a maintenance grant, which you don't have to pay back. This is being issued to help break down finnancial barriers so that students can access the opportunities higher education offers.
                <br><br>
                The amount you will recieve will depend on your household's income. For example, if household income is  £25,000 or less a year, then you could get up to <strong>£1,000 a year</strong>
                for your first and second year of study, or if your family's household income is between £25,000 and £30,000, you'll get between <strong>£500 and £1,000</strong>.
                The rates will lower to £750 to £375 for your third year of study, but all of this money is up to you on how to spend it, without the need to pay it back. This money could go on
                to help with many things, such as:

                <ul>
                <br>
                    <li>Maintain a stable food shopping budget without needing to cut food out from the list</li>
                    <li>Have enough money to afford any travel spending e.g., Train back home or Buses around the University</li>
                    <li>Avoid taking on credit-card debt or reaching overdraft on your banking account</li>
                </ul>

                <br> Reference: http://educationhub.blog.gov.uk/2025/11/what-the-budget-means-for-young-people/
                </p>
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