import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserDTO } from "./DTO/create.dto";

@Controller("users")
export class UserContoller{
    constructor(private userService:UserService){}
    @Get()
    getUsers(){
        return this.userService.getAllUser()
    }

    @Get(":id")
    getUserByID(@Param() params){
        let id = params.id
        return this.userService.getUserById(id)
    }

    @Post()
    createUser(@Body() body:UserDTO){
        return this.userService.createUser(body)
    }

    @Delete(":id")
    deleteUser(@Param() param){
        const id = param.id
        return this.userService.deleteUser(id)
    }
}