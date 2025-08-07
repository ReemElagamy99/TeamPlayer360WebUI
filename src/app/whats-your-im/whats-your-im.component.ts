import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-whats-your-im',
  templateUrl: './whats-your-im.component.html',
  styleUrls: ['./whats-your-im.component.css']
})
export class WhatsYourImComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    window.scrollTo(0, 0);
  }

}
