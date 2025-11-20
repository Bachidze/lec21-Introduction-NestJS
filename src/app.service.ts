import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {

  getHello(): string {
    return 'Hello World!';
  }

  getUser(){
    return {name:"giorgi",age:21}
  }

  calcNumber(a:number,b:number){
    return a + b
  }

}
