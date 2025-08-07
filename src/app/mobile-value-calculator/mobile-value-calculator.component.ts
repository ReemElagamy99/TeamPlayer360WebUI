import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Globals } from '../global';
import { ApiService } from '../api.service';
import { Options } from 'ng5-slider';
declare var $: any;
@Component({
  selector: 'app-mobile-value-calculator',
  templateUrl: './mobile-value-calculator.component.html',
  styleUrls: ['./mobile-value-calculator.component.css']
})
export class MobileValueCalculatorComponent implements OnInit, AfterViewInit {

  baseUrl:any="" ;
  title = 'Team Player Hr : Home';
  metadata:any;
  sliderData:any = [];
  testimonialData:any = [];
  partnerData:any = [];
  featureImage:any = "assets/images/contact_bnr.jpg";
  contents:any = {"section1":{"title":"How Teamplayer<sup>HR<\/sup> Works For You","items":[{"icon":"flaticon-email","title":"Invite Participants","detail":"Invite the relevant individuals and participants to each complete the 15 minute online confidential questionnaire."},{"icon":"flaticon-cogwheel","title":"Manage Processs","detail":"Managing the process is easy. A nominated administrator can simply login online and track the progress of all participants and compare IM result."},{"icon":"flaticon-list","title":"Select Participants","detail":"Once all the participants have completed their questionnaires, the administrator can retrieve instant reports illustrating the overall degree of compatibility between selected participants."}]},"section2":{"title":"Why wouldn't you want to save money, time and get the right cultural fit","heading":"What are the benefits !","image":"7Q5NAZ0FMcor4Ggr74nsLHCpWBLk3G2L5Bnd1hfh.jpeg","subheading":"How?","items":["Each questionnaire takes 15 minutes and using Patented Technology changes how Human Capital is selected and managed.","Accelerates the team selection process for managers, personnel and new applicants.","The compatibility of the participants can then be rated against either an organisation\u2019s culture as a whole, a sub-team, or specific individuals.","Compatibility rating can be used to defend team assignments and recruitment decisions from accusations of discrimination and provides objective evidence in support of selection."]},"section3":{"title":"Who we are","heading":"About Us","subheading":"Drives high performance team building for employers","content1":"<strong>TeamPlayer<sup>HR<\/sup> was the brainchild of James \u2018Jim\u2019 Lanas, a management and recruiting professional who saw first-hand the challenges of building, deploying and retaining a skilled workforce in the medical arena.<\/strong>","content2":"He recognized that there was a huge disconnect in the workplace between \u201cpaper\u201d credentials \u2013 the expertise, experience, and skillset that appear on a resume \u2013 and \"intrinsic\" credentials \u2013 the way employees react, respond, and appear in real-time in the work environment. He commissioned a U.K. Cambridge-educated behavioural psychologist to devise a questionnaire that would help identify this intrinsic matrix, or \"IM,\" in each person.","content3":"TeamPlayer<sup>HR<\/sup>, the solution that he created, is so revolutionary that it has been awarded patents. Top HR, personnel development and recruiting professionals in the UK and the United States are now part of the team.","image1":"z31g2EMMmS1VN2MhmBFWX7ClSJ3z9ehHT8cxtwCN.jpeg","image2":"gSzMefo9sECv7GjKnVkHASXeTLrYK0NuzThR8tnP.jpeg","image3":"JvXxqHWDqt77M1lgaKPSIgKiskjA62C9SvTGaOcZ.jpeg"},"section4":{"title":"Request Demo","policy":"Accept all privacy and policy.","button":"Request a demo","video_url":"https:\/\/www.youtube.com\/embed\/kZVzD7jb1Hg"},"section5":{"title":"Our specialities","heading":"TeamPlayer<sup>HR<\/sup> Value Calculator introduction","content1":"Companies suffer a productivity loss of between 20% to 30% due to unhappy and poorly engaged employees and cases where up to 31% of people quit a job within the first six months of employment or fail to last beyond their probationary period.","content2":"<p>The value delivered by TeamPlayer<sup>HR<\/sup> extends across four main areas:<\/p><ul class=\"two_part\"><li >Employee Productivity<\/li><li >Team Assignments<\/li><li >Management Focus<\/li><li>Staff Hiring<\/li><\/ul><p><strong >To see how TeamPlayer<sup >HR<\/sup> could benefit your organisation, please use the Value Calculator.<\/strong><\/p><ul  class=\"single_line mb-0\"><li><strong >Building Teams<\/strong> - benefits from building more engaged and compatible teams. <span ><span >An increase of up to 20% in employee productivity<\/span><span >A decrease of up to 20% of manager time focused on HR issues<\/span><\/span><\/li><li ><strong >Augmenting Teams<\/strong> - benefits when recruiting. <span ><span >Up to 30% reduction in the number and cost of bad hires<\/span><\/span><\/li><li ><strong >Agile<\/strong> - benefits when operating under an agile model. <span ><span >Savings of up to 20% when better aligned teams are operating on agile initiatives<\/span><\/span><\/li><\/ul>"},"section6":{"title":"Value Calculator"},"section7":{"title1":"Our Vision","content1":"We want to make people happy. They spend most of their waking hours in their place of work; those should be good hours. Compatibility among teams produces happier workers, higher productivity, and a stronger bottom line for employers. The real bottom line is that everyone wins with TeamPlayer<sup>HR<\/sup>.","title7":"Our Technology","content2":"Scientifically developed, consistent results designed by behavioural psychologists, the TeamPlayer<sup>HR<\/sup> solution statistically records how each participant perceives, interprets and approaches common workplace situations. TeamPlayer<sup>HR<\/sup> adds scientific objectivity to the team assignment and selection process because all participants are rated and compared by the same standardised measurements."},"section8":{"title":"OUR APPROACH","heading":"How are we different?","subheading":"TeamPlayer<sup>HR<\/sup> is not a psychometric test.","content":"<p>TeamPlayer<sup>HR<\/sup> is not like other personnel management software packages, which typically focus on identifying individuals\u2019 behavioural preferences.<\/p><p>TeamPlayer<sup>HR<\/sup> quickly assesses how individuals will interact with each other and tells its users whether individuals will work together effectively by assessing their cultural compatibility so they can create high performing teams.<\/p><p>TeamPlayer<sup>HR<\/sup> quickly assesses how individuals will interact with each other and tells its users whether individuals will work together effectively by assessing their cultural compatibility so they can create high performing teams.<\/p>","image":"dqtKKqmt333lesQIjpi9KBrixXC1TTtNdyO7mWck.png"},"section9":{"title":"Our testimonial","heading":"What People Say About","subheading":"What People Say About <span>TeamPlayer<sup >HR<\/sup><\/span>","content":"Don\u2019t just take our word for it. Our happy customers also say good things about TeamPlayer<sup>HR<\/sup>"}};
  constructor(private titleService: Title,private metaTagService: Meta,private global: Globals, private api: ApiService) {
    this.baseUrl = this.api.baseUrl;

  }
  emailData = {client_name:"",client_company:"",client_email:"",client_phone:"",projected_with_tphr:"",projected_without_tphr:"",anualSavingsTPHR:"",TPHRCostPerYear:""}
  tmp_avg_mgment_salary_per_year:any;
  tmp_avg_salary_per_employee:any;
  no_of_empoyees: number = 100;
  typical_team_size: number = 10;
  avg_salary_per_employee: number = 24000;
  avg_mgment_salary_per_year: number = 50000;
  percentage_assignment:number = 80;
  no_of_recruiters: number = 10;
  lieu_notice_of_leaves: number = 1;
  recrutmnt_cost_starting_salary: number = 20;
  percntge_on_mangment_time_hr_issues: number = 30;
  agile_check:boolean = true;
  fullly_loaded_cost_factor:any = 1.5;
  team_assignment_frequency_yearly: number = 2;
  no_recruiters_per_year: number = 10;
  projected_with_tphr:any;
  projected_without_tphr:any;
  anualSavingsTPHR:any;
  TPHRCostPerYear:any;
  noOfEmployeesOptions: Options = {
    floor: 0,
    ceil: 1000,
    step: 10
  };

  typical_team_sizeOptions: Options = {
    floor: 0,
    ceil: 100,
    step: 1
  };

  percentage_assignmentOptions: Options = {
    floor: 0,
    ceil: 100,
    step: 1
  };
  recrutmnt_cost_starting_salaryOptions: Options = {
    floor: 0,
    ceil: 100,
    step: 1
  };
  no_recruiters_per_yearOptions: Options = {
    floor: 0,
    ceil: 100,
    step: 1
  };
  percntge_on_mangment_time_hr_issuesOptions: Options = {
    floor: 0,
    ceil: 100,
    step: 1
  };

  ngAfterViewInit()
  {
    $("#web-header").hide();
    $("#footer").hide();
  }

  managementSalaryChange(){
    this.avg_mgment_salary_per_year = this.tmp_avg_mgment_salary_per_year;
    this.PerformCalculation();
  }

  employeSalaryChange(){
    this.avg_salary_per_employee = this.tmp_avg_salary_per_employee;
    this.PerformCalculation();
  }

  numberWithCommas(x) {
      x = parseInt(x);
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  kFormatter(num) {
      let tmp;
      if(Math.abs(num) > 999)
      {
        tmp = Math.sign(num)*((Math.abs(num)/1000));
        tmp = Math.trunc(tmp);
        tmp = tmp +'k';
      }
      else
      {
        tmp = Math.sign(num)*Math.abs(num);
      }

      return tmp;
  }

  PerformCalculation() {
    //debugger;
      var DB4 = this.no_of_empoyees;
      var DB6 = this.typical_team_size;
      var DB8 = this.no_of_empoyees/this.typical_team_size;
      var DB10 = this.team_assignment_frequency_yearly;
      var DB12 = DB8*DB10;
      var DB14 = this.percentage_assignment;
      var DB16 = this.agile_check;
      var DB18 = this.no_recruiters_per_year;
      var DB20 = (DB4*DB18)/100;
      var DB22 = ((DB12*DB14)/100) + DB20;
      var DB28 = 240;
      var DB26 = (DB4*DB28);
      var DB24 = (DB26/DB22);
      var DB41 = 2000;
      var HIB3 = this.avg_salary_per_employee;
      var HIB5 = this.recrutmnt_cost_starting_salary;//%
      var HIB7 = this.avg_mgment_salary_per_year;
      var HIB9 = 1;
      var HIB11 = this.percntge_on_mangment_time_hr_issues;//%
      var HIB13 = this.fullly_loaded_cost_factor;
      var CC6 = DB20;
      var CC8 = (HIB3*HIB5)/100;
      var CC10 = CC6*CC8;
      var CC12 = 30;//%
      var CC14 = (CC6*CC12)/100;
      var CC16 = (CC8*CC14);
      var CC18 = (CC14*(HIB3/12))*HIB9;
      var CC20 = CC16+CC18;
      var CC22 = 30;//%
      var CC24 = CC20 - ((CC20*CC22)/100);
      var CC28 = (this.agile_check == true)?2:1;
      var CC30 = (DB12*DB14*CC28)/100;
      var CC32 = 20;//%
      var CC34 = Math.ceil((CC30*CC32)/100);
      var CC36 = CC34;
      var CC50 = HIB7*HIB13;
      var CC48 = DB4/DB6;
      var CC38 = (CC50/12)*CC36*CC48;
      var CC40 = 20;//%
      var CC42 = CC38 - ((CC38*CC40)/100);
      var CC46 = (this.agile_check == true)?2:1;
      var CC52 = CC48*CC50;
      var CC54 = ((CC52*HIB11)/100)*CC46;
      var CC56 = 20;//%
      var CC58 = CC54 - ((CC54*CC56)/100)*CC46;
      var CC63 = DB4;
      var CC65 = CC63 - CC48;
      var CC67 = HIB3 * HIB13;
      var CC69 = CC65 * CC67;
      var CC71 = 20;//%
      var CC73 = CC69*(1-CC71/100);
      var CC77 = CC20+CC38+CC54+CC69;
      var CC79 = CC24+CC42+CC58+CC73;
      var CC81 = CC77 - CC79;
      var DB30 = CC20+CC54+CC38+CC69;
      var DB32 = CC24+CC58+CC42+CC73;
      var DB34 = DB30-DB32;
      var DB36 = DB34/DB26;
      var ppgraph = (DB32 / DB30) * 100;
      var percentage_projected_graph = Math.trunc(ppgraph);
      this.projected_with_tphr = DB32;
      this.projected_without_tphr = DB30;
      this.anualSavingsTPHR = DB34;
      this.TPHRCostPerYear = DB26;

      // ===========================================  Update the DOM
      $('#projected_with_tphr').text('£ ' + this.numberWithCommas(DB32));
      $('#projected_without_tphr').text('£ ' + this.numberWithCommas(DB30));
      $('#idAnualSavingsTPHR').text('£ ' + this.numberWithCommas(DB34));
      $('#idTPHRCostPerYear').text('£ ' + this.numberWithCommas(DB26));

      $('#svg_1').attr('d', 'm10,190c1,0 313,24 532,' + '-' + (percentage_projected_graph * 2 - 15) + '');
      $('#projectedWITHTPHR').text(this.kFormatter(DB32)).css('top',(160 - (percentage_projected_graph * 2)) + 'px');
      $('#projectedWITHOUTTPHR').text(this.kFormatter(DB30));

      $('#projected_with_tphrHid').val(DB32);
      $('#projected_without_tphrHid').val(DB30);
      $('#tphr_cost_per_year').val(DB26);
      $('#tphr_anual_savings').val(DB34);
  }

  setAverageSalary(sal){
    this.avg_salary_per_employee = sal;
    this.PerformCalculation();
  }

  setAverageManagementSalary(sal){
    this.avg_mgment_salary_per_year = sal;
    this.PerformCalculation();
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);

    var advanceFieldFlag = false;
    $('#advance').click(function(){
        $('.defaultInput').animate({scrollTop:370}, 'slow')
        $('.advncFields').toggle();
        advanceFieldFlag = !advanceFieldFlag;
        if (advanceFieldFlag) {
            $(this).text('Basic');
        } else {
            $(this).text('Advance');
        }
        $("#divValueCalculatorEmail").hide();
    });

    $('#proceed').click(function(){
      $("#divDefault").hide();
      $(".buttons_panel").hide();
      $("#divValueCalculatorEmail").show();

    });

    this.PerformCalculation();

  }

  sendValueEmail(){
    console.log(this.emailData);
    this.emailData.projected_with_tphr = this.projected_with_tphr;
    this.emailData.projected_without_tphr = this.projected_without_tphr;
    this.emailData.anualSavingsTPHR = this.anualSavingsTPHR;
    this.emailData.TPHRCostPerYear = this.TPHRCostPerYear;
    this.api.postValueEmail(this.emailData).subscribe((data:any)=>{
      console.log(data);
    });
  }

}
