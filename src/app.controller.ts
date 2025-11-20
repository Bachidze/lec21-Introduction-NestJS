import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("")
  getUser(){
    // return {name:"giorgi",age:21}
    return this.appService.getUser()
  }

  @Get("")
  calcNumber(){
    // return 10 + 5
    return this.appService.calcNumber(10,20)
  }
}