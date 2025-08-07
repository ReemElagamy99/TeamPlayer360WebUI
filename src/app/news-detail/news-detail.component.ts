import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { Globals } from '../global';
import { ApiService } from '../api.service';
@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.css']
})
export class NewsDetailComponent implements OnInit {

  baseUrl:any="" ;
  title = 'TeamPlayerHR : News';
  metadata:any;
  featureImage:any = 'assets/images/contact_bnr.jpg';
  content:any="";
  news:any = [];
  newsList:any = [];
  slug:any = "";
  constructor(private titleService: Title,private route:ActivatedRoute,private metaTagService: Meta,private global: Globals, private api: ApiService) {
    this.baseUrl = this.api.baseUrl;
  }

  ngOnInit(): void {
    this.slug = this.route.snapshot.paramMap.get('slug');
    window.scrollTo(0, 0);
    this.getData();
  }
  getData(){
    this.titleService.setTitle(this.title);
    this.metaTagService.updateTag(
      { name: 'description', content: 'Our goal is to help you quickly find employees who will meet your exact needs and stay with your organization in the long run. How can we do this? The answer is simple: The Career Matching Assessment Tool (Team Player Hr) and its proprietary technology 2' }
    );
    this.api.getNewsDetail(this.slug).subscribe((data: any[])=>{
      var response:any = data;
      this.news = response.data;
      this.titleService.setTitle(this.news.title);
      this.metaTagService.updateTag(
        { name: 'description', content: this.news.description }
      );
    });
    this.api.getNews().subscribe((data: any[])=>{
      var response:any = data;
      this.newsList = response.data;
      console.log(this.newsList);
    });
  }

}
