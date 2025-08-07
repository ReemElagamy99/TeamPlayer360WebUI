import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Globals } from '../global';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {
  baseUrl:any="" ;
  title = 'TeamPlayerHR : News';
  metadata:any;
  featureImage:any = 'assets/images/contact_bnr.jpg';
  content:any="";
  news:any = [];
  constructor(private titleService: Title,private metaTagService: Meta,private global: Globals, private api: ApiService) {
    this.baseUrl = this.api.baseUrl;
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.setMeta();
  }
  setMeta(){
    this.titleService.setTitle(this.title);
    this.metaTagService.updateTag(
      { name: 'description', content: 'Our goal is to help you quickly find employees who will meet your exact needs and stay with your organization in the long run. How can we do this? The answer is simple: The Career Matching Assessment Tool (Team Player Hr) and its proprietary technology 2' }
    );
    this.api.getNews().subscribe((data: any[])=>{
      var response:any = data;
      this.news = response.data;
      console.log(this.news);
    });
  }

}
