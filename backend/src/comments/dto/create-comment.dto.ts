import { IsString, IsNotEmpty } from "class-validator";

export class CreateCommentDto {
 @IsNotEmpty()   
 @IsString()
 text!: String;

 @IsNotEmpty()
 @IsString()
 userId!: string;

 parentId!: null | string;

}
